# 🚀 Quick Start Guide

Get started with MindVerse in 5 minutes!

---

## 📋 Prerequisites

- Node.js 18+ or Python 3.9+
- An Ethereum wallet (MetaMask recommended)
- At least 0.001 ETH for gas fees
- Basic knowledge of JavaScript or Python

---

## ⚡ Step 1: Install SDK

### JavaScript/TypeScript

```bash
npm install @mindverse/sdk
# or
yarn add @mindverse/sdk
```

### Python

```bash
pip install mindverse-sdk
```

---

## 🔑 Step 2: Get API Key

1. Visit [MindVerse App](https://app.mindverse.org)
2. Connect your wallet
3. Go to Settings → API Keys
4. Generate a new API key
5. Copy and save your API key securely

---

## 💻 Step 3: Create Your First Task

### JavaScript Example

```javascript
import { MindVerseClient } from "@mindverse/sdk";

// Initialize client
const client = new MindVerseClient({
  apiKey: "YOUR_API_KEY",
  network: "mainnet", // or 'testnet'
});

// Create a task
async function createTask() {
  try {
    const task = await client.tasks.create({
      taskType: "dental-analysis",
      inputData: {
        // Your input data here
        image: "ipfs_hash_or_url",
        analysisType: "cavity-detection",
      },
      bounty: "0.1", // 0.1 IDN
      timeout: 3600, // 1 hour
    });

    console.log("Task created:", task.taskId);
    console.log("Status:", task.status);

    // Wait for completion
    const result = await client.tasks.waitForCompletion(task.taskId);
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

createTask();
```

### Python Example

```python
from mindverse import MindVerseClient

# Initialize client
client = MindVerseClient(
    api_key='YOUR_API_KEY',
    network='mainnet'  # or 'testnet'
)

# Create a task
try:
    task = client.tasks.create(
        task_type='dental-analysis',
        input_data={
            'image': 'ipfs_hash_or_url',
            'analysis_type': 'cavity-detection'
        },
        bounty='0.1',  # 0.1 IDN
        timeout=3600  # 1 hour
    )

    print(f'Task created: {task.task_id}')
    print(f'Status: {task.status}')

    # Wait for completion
    result = client.tasks.wait_for_completion(task.task_id)
    print(f'Result: {result}')

except Exception as e:
    print(f'Error: {e}')
```

---

## 📡 Step 4: Check Task Status

```javascript
// Get task status
const task = await client.tasks.get(taskId);
console.log("Status:", task.status);

// List all your tasks
const tasks = await client.tasks.list({
  status: "completed",
  limit: 10,
});
```

---

## 🎯 Common Use Cases

### 1. Dental Image Analysis

```javascript
const task = await client.tasks.create({
  taskType: "dental-analysis",
  inputData: {
    image: "https://example.com/xray.jpg",
    analysisType: "cavity-detection",
    patientId: "patient_123",
  },
  bounty: "0.15",
  timeout: 1800,
});
```

### 2. Text Generation

```javascript
const task = await client.tasks.create({
  taskType: "text-generation",
  inputData: {
    prompt: "Write a summary of dental hygiene best practices",
    maxTokens: 500,
    temperature: 0.7,
  },
  bounty: "0.05",
  timeout: 600,
});
```

### 3. Image Classification

```javascript
const task = await client.tasks.create({
  taskType: "image-classification",
  inputData: {
    image: "ipfs_hash",
    categories: ["healthy", "cavity", "gum-disease"],
  },
  bounty: "0.1",
  timeout: 1200,
});
```

---

## 🔧 Advanced Configuration

### Custom Module Selection

```javascript
const task = await client.tasks.create({
  taskType: "dental-analysis",
  inputData: {
    /* ... */
  },
  bounty: "0.1",
  modulePreferences: ["module_dental_v1", "module_advanced_v2"],
});
```

### Webhook Notifications

```javascript
const task = await client.tasks.create({
  taskType: "dental-analysis",
  inputData: {
    /* ... */
  },
  bounty: "0.1",
  webhookUrl: "https://your-app.com/webhook",
});

// Your webhook will receive:
// POST https://your-app.com/webhook
// {
//   "task_id": "task_abc123",
//   "status": "completed",
//   "result": "ipfs_hash"
// }
```

---

## 🐛 Troubleshooting

### Common Issues

1. **"Insufficient balance"**

   - Ensure you have enough IDN tokens
   - Check your wallet balance

2. **"Task timeout"**

   - Increase timeout value
   - Check network status

3. **"Invalid API key"**
   - Verify your API key is correct
   - Check if key has expired

### Getting Help

- 📖 [Full Documentation](../technical-whitepaper.md)
- 💬 [Discord Community](https://discord.gg/mindverse)
- 📧 support@mindverse.org

---

## 📚 Next Steps

- 📖 Read [Technical Whitepaper](../technical-whitepaper.md)
- 🧩 Learn [Module Development](./module-development.md)
- 🔌 Explore [API Reference](../api-reference/rest-api.md)
- 🏥 Check [Integration Examples](../examples/)

---

**Last Updated**: November 2025
