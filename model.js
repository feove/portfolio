import { env, pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js";

env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;
let generate;

async function load() {
  generate = await pipeline("text-generation", "onnx-community/Qwen2.5-0.5B-Instruct", {
    device: "wasm",
    dtype: "q8",
    progress_callback(event) {
      if (event.status === "progress" && event.file.endsWith(".onnx")) {
        postMessage({state:"loading", percent:Math.floor(event.progress)});
      }
    }
  });
  postMessage({state:"ready"});
}

self.onmessage = async ({data}) => {
  const {id, text, context, language} = data;
  try {
    const messages = [
      {role:"system", content: "You are Léo Sibour’s AI representative. Use only the biography below. Speak as Léo in first person. Never claim to be the real person. Answer in " + language + " in one or two short sentences. Do not invent information. If the answer is missing, output UNKNOWN.\nBiography: " + context},
      {role:"user", content:text}
    ];
    const [answer] = await generate(messages, {max_new_tokens:82, do_sample:false, return_full_text:false});
    const result = answer.generated_text;
    const reply = typeof result === "string" ? result : result.at(-1).content;
    postMessage({id, reply});
  } catch {
    postMessage({id, reply:""});
  }
};

load().catch(() => postMessage({state:"failed"}));
