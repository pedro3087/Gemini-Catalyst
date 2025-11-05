# Gemini Catalyst

**Igniting Your Creative Workflow with AI**

Gemini Catalyst is an all-in-one creative application powered by the Google Gemini API. It's designed to be a powerful assistant for marketers, designers, and creators, featuring an intelligent chatbot, a stunning image generator, and an automated tool for creating complete email marketing campaigns from a single prompt.

---

## ✨ Features

### 1. 🤖 Intelligent Chat Bot
Engage in dynamic, real-time conversations with a helpful AI assistant.
- **Streaming Responses**: Get instant feedback as the model "thinks," providing a fluid user experience.
- **Markdown Support**: Responses are rendered with rich formatting (headings, lists, bolding) for better readability.
- **Conversation Context Meter**: A visual progress bar tracks the length of the current conversation. This helps users understand the model's "memory" and know when it might be time to start fresh.
- **Clear Conversation**: Easily reset the chat history with a single click to start a new topic.
- **Secure Rendering**: Uses the `marked` library to safely parse and render Markdown, protecting against XSS vulnerabilities.

### 2. 🎨 Image Generator
Bring your ideas to life with a powerful text-to-image generator.
- **High-Quality Visuals**: Leverages Google's `imagen-4.0-generate-001` model to create stunning, high-resolution images.
- **Simple Interface**: Just type a descriptive prompt and let the AI handle the rest.
- **Creative Freedom**: Ideal for generating assets for marketing materials, social media, or creative inspiration.

### 3. 🚀 Campaign Generator
Automate your marketing workflow by generating complete email campaigns from a simple idea.
- **One-Prompt Creation**: Describe your goal (e.g., "a summer sale for coffee beans"), and the app generates everything you need.
- **Comprehensive Output**: Produces a catchy **subject line**, compelling **email body copy** (in Markdown), and a beautiful, relevant **header image**.
- **Seamless Integration**: The app first generates the text content and then uses a derived prompt to create a matching visual with the image generator.

---

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **AI Engine**: Google Gemini API (`@google/genai`)
- **Core Models**:
  - `gemini-2.5-flash`: For chat and campaign content generation.
  - `imagen-4.0-generate-001`: For high-quality image generation.
- **Security**: `marked` for sanitized Markdown-to-HTML conversion.

---

## 🔐 Security

This application prioritizes security. All AI-generated content is processed through the `marked` library before being rendered in the DOM. This sanitizes the output, converting Markdown to safe HTML and effectively mitigating the risk of Cross-Site Scripting (XSS) attacks.
