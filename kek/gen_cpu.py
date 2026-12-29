# Local CPU generation on the runner: SDXL base 1.0 + LCM-LoRA (open licenses), no external API.
import json, sys, os, torch
from diffusers import DiffusionPipeline, LCMScheduler
job = json.load(open('kek/job.json')); k = int(sys.argv[1]); n = int(sys.argv[2])
os.makedirs('out', exist_ok=True)
pipe = DiffusionPipeline.from_pretrained("stabilityai/stable-diffusion-xl-base-1.0", torch_dtype=torch.float32)
pipe.load_lora_weights("latent-consistency/lcm-lora-sdxl"); pipe.fuse_lora()
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
torch.set_num_threads(os.cpu_count())
for i, p in enumerate(job['prompts']):
    if not p or i % n != k: continue
    g = torch.Generator().manual_seed(100 + i)
    im = pipe(prompt=job['style'] + ", " + p, negative_prompt=job.get('neg', ''), num_inference_steps=6, guidance_scale=1.5, width=768, height=1344, generator=g).images[0]
    im.save(f'out/i{i:02d}.jpg', quality=90); print(i, 'ok', flush=True)
