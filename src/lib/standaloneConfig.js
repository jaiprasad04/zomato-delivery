export const standaloneConfig = {
  appId: "cmq52hwn40001z0u4bcs38f06",
  name: "zomato delivery",
  templateId: "ai-image",
  config: {
  "systemPrompt": "You are an artistic AI that generates photorealistic image renderings based on text prompts.",
  "aspectRatio": "1:1",
  "model": "nano-banana-2",
  "creditCost": 5,
  "modelEndpoint": "https://api.muapi.ai/api/v1/nano-banana-2-edit",
  "userParams": [
    {
      "key": "prompt",
      "label": "Prompt",
      "type": "textarea",
      "defaultValue": "Edit the existing tropical kitchen image while preserving the banana typography that spells “NANO BANANA 2 EDIT.” Enhance the realism, clarity, and visual impact. Improve lighting so the bananas have richer highlights and deeper natural shadows, making the letters stand out more prominently. Refine the banana textures to appear fresher, smoother, and more vibrant yellow while keeping realistic imperfections.\n\nClean up distracting fragments while keeping a few intentional peel pieces to maintain the editing theme. Improve depth of field slightly so the banana letters remain perfectly sharp while the background becomes more softly blurred. Enhance overall color balance to achieve a premium, poster-quality look.\n\nEnsure the banana letters remain perfectly readable, centered, and dominant in the composition. Maintain natural kitchen realism while giving the final image a polished, high-end advertisement aesthetic.",
      "options": [],
      "optionsText": "",
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "key": "images_list",
      "label": "Images List",
      "type": "image_list",
      "defaultValue": [],
      "options": [],
      "optionsText": "",
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "key": "aspect_ratio",
      "label": "Aspect Ratio",
      "type": "enum",
      "defaultValue": "Auto",
      "options": [
        "Auto"
      ],
      "optionsText": "Auto",
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "key": "google_search",
      "label": "Google Search",
      "type": "boolean",
      "defaultValue": false,
      "options": [],
      "optionsText": "",
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "key": "resolution",
      "label": "Resolution",
      "type": "enum",
      "defaultValue": "1k",
      "options": [
        "1k"
      ],
      "optionsText": "1k",
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "key": "output_format",
      "label": "Output Format",
      "type": "enum",
      "defaultValue": "jpg",
      "options": [
        "jpg"
      ],
      "optionsText": "jpg",
      "min": 0,
      "max": 100,
      "step": 1
    }
  ]
}
};
