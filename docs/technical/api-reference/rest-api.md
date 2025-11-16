# 🔌 MindVerse REST API Reference

**Base URL**: `https://api.mindverse.org/v1`  
**Version**: 1.0.0  
**Authentication**: Bearer Token

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Tasks API](#tasks-api)
3. [Workers API](#workers-api)
4. [Modules API](#modules-api)
5. [Payments API](#payments-api)
6. [Error Handling](#error-handling)

---

## 🔐 Authentication

All API requests require authentication using a Bearer token.

```javascript
headers: {
  'Authorization': 'Bearer YOUR_API_KEY',
  'Content-Type': 'application/json'
}
```

### Get API Key

1. Connect your wallet
2. Visit [API Keys](https://app.mindverse.org/settings/api-keys)
3. Generate new API key

---

## 🎯 Tasks API

### Create Task

Create a new AI task.

**Endpoint**: `POST /tasks`

**Request Body**:
```json
{
  "task_type": "dental-analysis",
  "input_data": "ipfs_hash_or_direct_data",
  "bounty": "0.1",
  "timeout": 3600,
  "module_preferences": ["module-id-1", "module-id-2"]
}
```

**Response**:
```json
{
  "task_id": "task_abc123",
  "status": "pending",
  "estimated_cost": "0.1 IDN",
  "created_at": "2025-11-15T10:30:00Z"
}
```

**Example**:
```javascript
const response = await fetch('https://api.mindverse.org/v1/tasks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    task_type: 'dental-analysis',
    input_data: 'QmXxxx...',
    bounty: '0.1',
    timeout: 3600
  })
});

const task = await response.json();
```

### Get Task

Get task details by ID.

**Endpoint**: `GET /tasks/{task_id}`

**Response**:
```json
{
  "task_id": "task_abc123",
  "task_type": "dental-analysis",
  "status": "completed",
  "requester": "0x1234...",
  "assigned_worker": "0x5678...",
  "bounty": "0.1 IDN",
  "input_hash": "0xabc...",
  "output_hash": "0xdef...",
  "result": "ipfs_hash_to_result",
  "created_at": "2025-11-15T10:30:00Z",
  "completed_at": "2025-11-15T10:35:00Z"
}
```

### List Tasks

List all tasks with optional filters.

**Endpoint**: `GET /tasks`

**Query Parameters**:
- `status`: Filter by status (pending, assigned, completed, failed)
- `task_type`: Filter by task type
- `requester`: Filter by requester address
- `limit`: Number of results (default: 20, max: 100)
- `offset`: Pagination offset

**Response**:
```json
{
  "tasks": [
    {
      "task_id": "task_abc123",
      "status": "completed",
      "task_type": "dental-analysis",
      "bounty": "0.1 IDN",
      "created_at": "2025-11-15T10:30:00Z"
    }
  ],
  "total": 150,
  "limit": 20,
  "offset": 0
}
```

---

## 👥 Workers API

### Register Worker

Register a new AI worker node.

**Endpoint**: `POST /workers/register`

**Request Body**:
```json
{
  "model_types": ["llm", "vision", "nlp"],
  "supported_tasks": ["dental-analysis", "text-generation"],
  "stake": "10000",
  "metadata": {
    "gpu_memory": "16GB",
    "compute_capacity": "high"
  }
}
```

### Get Worker Info

Get worker information.

**Endpoint**: `GET /workers/{worker_address}`

**Response**:
```json
{
  "worker_address": "0x5678...",
  "model_types": ["llm", "vision"],
  "supported_tasks": ["dental-analysis"],
  "stake": "10000 IDN",
  "reliability": "98.5%",
  "total_tasks_completed": 1250,
  "total_tasks_failed": 5,
  "is_active": true,
  "last_heartbeat": "2025-11-15T10:30:00Z"
}
```

### List Workers

List all active workers.

**Endpoint**: `GET /workers`

**Query Parameters**:
- `model_type`: Filter by model type
- `task_type`: Filter by supported task type
- `min_reliability`: Minimum reliability percentage
- `limit`: Number of results
- `offset`: Pagination offset

---

## 🧩 Modules API

### List Modules

List available AI modules.

**Endpoint**: `GET /modules`

**Response**:
```json
{
  "modules": [
    {
      "module_id": "module_dental_v1",
      "name": "Dental Analysis Module",
      "version": "1.0.0",
      "task_types": ["dental-analysis"],
      "fee_percentage": 5,
      "developer": "0xabcd...",
      "rating": 4.8,
      "total_uses": 5000
    }
  ]
}
```

### Get Module Details

Get detailed information about a module.

**Endpoint**: `GET /modules/{module_id}`

---

## 💰 Payments API

### Get Payment History

Get payment history for an address.

**Endpoint**: `GET /payments`

**Query Parameters**:
- `address`: Wallet address
- `type`: Payment type (reward, fee, refund)
- `limit`: Number of results
- `offset`: Pagination offset

**Response**:
```json
{
  "payments": [
    {
      "payment_id": "pay_xyz789",
      "type": "reward",
      "amount": "0.06 IDN",
      "task_id": "task_abc123",
      "timestamp": "2025-11-15T10:35:00Z",
      "transaction_hash": "0x123..."
    }
  ],
  "total": 50
}
```

---

## ⚠️ Error Handling

All errors follow this format:

```json
{
  "error": {
    "code": "TASK_NOT_FOUND",
    "message": "Task with ID 'task_abc123' not found",
    "details": {}
  }
}
```

### Error Codes

- `INVALID_API_KEY`: Invalid or expired API key
- `INSUFFICIENT_BALANCE`: Insufficient balance for operation
- `TASK_NOT_FOUND`: Task ID not found
- `INVALID_TASK_STATUS`: Task status doesn't allow this operation
- `RATE_LIMIT_EXCEEDED`: Too many requests
- `VALIDATION_ERROR`: Request validation failed
- `INTERNAL_ERROR`: Server error

### HTTP Status Codes

- `200 OK`: Success
- `201 Created`: Resource created
- `400 Bad Request`: Invalid request
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

---

## 📚 SDKs

We provide official SDKs for easier integration:

- [JavaScript SDK](./javascript-sdk.md)
- [Python SDK](./python-sdk.md)
- [Go SDK](./go-sdk.md) (Coming soon)

---

## 🔗 Related Documentation

- [Quick Start Guide](../integration-guides/quick-start.md)
- [Module Development](../integration-guides/module-development.md)
- [Technical Whitepaper](../technical-whitepaper.md)

---

**Last Updated**: November 2025  
**API Version**: 1.0.0

