# Local CPU generation on the runner: SDXL base 1.0 + LCM-LoRA + IP-Adapter (hero reference), open licenses.
import json, sys, os, torch
from diffusers import DiffusionPipeline, LCMScheduler
from diffusers.utils import load_image
job = json.load(open('kek/job.json')); k = int(sys.argv[1]); n = int(sys.argv[2])
os.makedirs('out', exist_ok=True)
pipe = DiffusionPipeline.from_pretrained("stabilityai/stable-diffusion-xl-base-1.0", torch_dtype=torch.bfloat16)
pipe.enable_attention_slicing(); pipe.enable_vae_tiling()
pipe.load_ip_adapter("h94/IP-Adapter", subfolder="sdxl_models", weight_name="ip-adapter_sdxl.bin")
pipe.load_lora_weights("latent-consistency/lcm-lora-sdxl"); pipe.fuse_lora()
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
torch.set_num_threads(os.cpu_count())
ref = load_image('kek/ref.jpg')
for i, p in enumerate(job['prompts']):
    if not p or i % n != k: continue
    hero = i in job.get('hero', [])
    pipe.set_ip_adapter_scale(job.get('ip', 0.55) if hero else job.get('ip_style', 0.3))
    g = torch.Generator().manual_seed(200 + i)
    im = pipe(prompt=job['style'] + ", " + p, negative_prompt=job.get('neg', ''), ip_adapter_image=ref, num_inference_steps=8, guidance_scale=1.5, width=768, height=1344, generator=g).images[0]
    im.save(f'out/i{i:02d}.jpg', quality=90); print(i, 'ok', flush=True)
