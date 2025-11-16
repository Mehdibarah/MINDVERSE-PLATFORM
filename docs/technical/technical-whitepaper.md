# ⚙️ MindVerse Technical Whitepaper

**Version**: 1.0.0  
**Last Updated**: November 2025  
**Audience**: Developers, Technical Users, System Architects

---

## 📋 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Smart Contract Specifications](#smart-contract-specifications)
3. [Network Protocols](#network-protocols)
4. [API Documentation](#api-documentation)
5. [Security Model](#security-model)
6. [Node Operation](#node-operation)
7. [Module Development](#module-development)
8. [Integration Guide](#integration-guide)

---

## 🏗️ Architecture Overview

### System Layers

#### Base Layer (Blockchain)

- **Blockchain**: Ethereum Mainnet
- **Smart Contracts**: Solidity 0.8.19+
- **Token Standard**: ERC-20 (IDN Token)
- **Consensus**: Ethereum PoS

#### Execution Layer

- **AI Node Network**: Distributed compute nodes
- **Task Distribution**: Decentralized task allocation
- **Resource Management**: Dynamic resource allocation

#### Service Layer

- **AI Modules**: Specialized AI services
- **API Gateway**: RESTful API interface
- **Marketplace**: Module marketplace

### Core Components

1. **Task Registry**: Records and tracks all AI tasks
2. **Worker Pool**: Manages active nodes and resources
3. **Module Marketplace**: Marketplace for composable AI modules
4. **Payment System**: Automatic payment and reward distribution

---

## 🔧 Smart Contract Specifications

### TaskRegistry.sol

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract TaskRegistry {
    struct AITask {
        string taskId;
        string taskType;
        address requester;
        uint256 bounty;
        address assignedWorker;
        TaskStatus status;
        uint256 createdAt;
        uint256 timeout;
        string inputHash;
        string outputHash;
    }

    enum TaskStatus {
        Pending,
        Assigned,
        InProgress,
        Completed,
        Failed,
        Cancelled
    }

    mapping(string => AITask) public tasks;
    string[] public taskIds;

    event TaskCreated(string indexed taskId, address indexed requester);
    event TaskAssigned(string indexed taskId, address indexed worker);
    event TaskCompleted(string indexed taskId, string outputHash);

    function createTask(
        string memory taskId,
        string memory taskType,
        uint256 timeout
    ) external payable returns (bool) {
        require(msg.value >= 0.0006 ether, "Insufficient base fee");

        tasks[taskId] = AITask({
            taskId: taskId,
            taskType: taskType,
            requester: msg.sender,
            bounty: msg.value,
            assignedWorker: address(0),
            status: TaskStatus.Pending,
            createdAt: block.timestamp,
            timeout: timeout,
            inputHash: "",
            outputHash: ""
        });

        taskIds.push(taskId);
        emit TaskCreated(taskId, msg.sender);
        return true;
    }

    function assignTask(string memory taskId, address worker) external {
        require(tasks[taskId].status == TaskStatus.Pending, "Task not pending");
        tasks[taskId].assignedWorker = worker;
        tasks[taskId].status = TaskStatus.Assigned;
        emit TaskAssigned(taskId, worker);
    }

    function completeTask(
        string memory taskId,
        string memory outputHash
    ) external {
        require(
            tasks[taskId].assignedWorker == msg.sender,
            "Not assigned worker"
        );
        require(
            tasks[taskId].status == TaskStatus.Assigned ||
            tasks[taskId].status == TaskStatus.InProgress,
            "Invalid status"
        );

        tasks[taskId].outputHash = outputHash;
        tasks[taskId].status = TaskStatus.Completed;
        emit TaskCompleted(taskId, outputHash);
    }
}
```

### WorkerManagement.sol

```solidity
contract WorkerManagement {
    struct AIWorker {
        address workerAddress;
        string[] modelTypes;
        string[] supportedTasks;
        uint256 stake;
        uint256 reliability;
        bool isActive;
        uint256 lastHeartbeat;
        uint256 totalTasksCompleted;
        uint256 totalTasksFailed;
    }

    mapping(address => AIWorker) public workers;
    address[] public workerAddresses;

    uint256 public constant MIN_STAKE = 10000 * 10**18; // 10,000 IDN
    uint256 public constant REGISTRATION_FEE = 100 * 10**18; // 100 IDN

    event WorkerRegistered(address indexed worker);
    event WorkerStaked(address indexed worker, uint256 amount);
    event WorkerHeartbeat(address indexed worker);

    function registerWorker(
        string[] memory modelTypes,
        string[] memory supportedTasks
    ) external payable {
        require(msg.value >= REGISTRATION_FEE, "Insufficient registration fee");
        require(!workers[msg.sender].isActive, "Already registered");

        workers[msg.sender] = AIWorker({
            workerAddress: msg.sender,
            modelTypes: modelTypes,
            supportedTasks: supportedTasks,
            stake: 0,
            reliability: 10000, // 100.00% (scaled by 100)
            isActive: true,
            lastHeartbeat: block.timestamp,
            totalTasksCompleted: 0,
            totalTasksFailed: 0
        });

        workerAddresses.push(msg.sender);
        emit WorkerRegistered(msg.sender);
    }

    function stakeTokens(uint256 amount) external {
        require(workers[msg.sender].isActive, "Not registered");
        // Transfer tokens from user to contract
        // Implementation depends on token contract
        workers[msg.sender].stake += amount;
        emit WorkerStaked(msg.sender, amount);
    }

    function updateHeartbeat() external {
        require(workers[msg.sender].isActive, "Not registered");
        workers[msg.sender].lastHeartbeat = block.timestamp;
        emit WorkerHeartbeat(msg.sender);
    }
}
```

### PaymentDistribution.sol

```solidity
contract PaymentDistribution {
    uint256 public constant WORKER_SHARE = 60; // 60%
    uint256 public constant MODULE_DEV_SHARE = 20; // 20%
    uint256 public constant NETWORK_TREASURY_SHARE = 10; // 10%
    uint256 public constant INSURANCE_SHARE = 5; // 5%
    uint256 public constant GOVERNANCE_SHARE = 5; // 5%

    function distributeRewards(string memory taskId) internal {
        AITask memory task = taskRegistry.tasks(taskId);
        uint256 totalBounty = task.bounty;

        // Distribute to worker (60%)
        uint256 workerReward = (totalBounty * WORKER_SHARE) / 100;
        payable(task.assignedWorker).transfer(workerReward);

        // Distribute to module developer (20%)
        // Implementation depends on module system

        // Distribute to network treasury (10%)
        // Implementation depends on treasury system

        // Distribute to insurance fund (5%)
        // Implementation depends on insurance system

        // Distribute to governance rewards (5%)
        // Implementation depends on governance system
    }
}
```

### InflationManager.sol

```solidity
contract InflationManager {
    uint256 public inflationRate; // Scaled by 1e18 (1% = 1e16)
    uint256 public lastAdjustment;
    uint256 public constant ADJUSTMENT_INTERVAL = 90 days;
    uint256 public constant BASE_INFLATION = 1e16; // 1%
    uint256 public constant MAX_INFLATION = 10e16; // 10%

    function calculateInflation() public view returns (uint256) {
        uint256 utilization = getNetworkUtilization();
        // Formula: 1% + (utilization * 0.05%)
        uint256 dynamicInflation = BASE_INFLATION + (utilization * 5e14);
        return dynamicInflation > MAX_INFLATION ? MAX_INFLATION : dynamicInflation;
    }

    function getNetworkUtilization() public view returns (uint256) {
        // Calculate based on daily tasks, network capacity, etc.
        // Returns value scaled by 1e18 (0-1 range)
        // Implementation details...
        return 0; // Placeholder
    }

    function distributeNewTokens() public {
        require(
            block.timestamp >= lastAdjustment + ADJUSTMENT_INTERVAL,
            "Too early"
        );

        inflationRate = calculateInflation();
        uint256 totalSupply = tokenContract.totalSupply();
        uint256 newTokens = (totalSupply * inflationRate) / 1e18;

        // Distribute new tokens:
        // 60% to staking rewards
        // 25% to ecosystem development
        // 15% to network treasury

        lastAdjustment = block.timestamp;
    }
}
```

---

## 🔗 Network Protocols

### Proof of Useful AI Work (PoUAW)

Worker selection mechanism:

```
Score_worker = α × Reliability + β × Specialization + γ × Stake + δ × Performance
```

Where:

- **α** = 0.4 (Reliability weight)
- **β** = 0.2 (Specialization weight)
- **γ** = 0.2 (Stake weight)
- **δ** = 0.2 (Performance weight)

### Proof of Execution

Each successful execution must include:

- **Input Hash**: SHA3-256 hash of input data
- **Output Hash**: SHA3-256 hash of output results
- **Model Hash**: SHA3-256 hash of AI model used
- **Computation Proof**: ZK-proof of computation (optional)
- **Digital Signature**: Worker's signature

---

## 🎯 API Documentation

See [API Reference](./api-reference/rest-api.md) for complete API documentation.

### Quick Example

```javascript
// Create a task
const response = await fetch("https://api.mindverse.org/v1/tasks", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_API_KEY",
  },
  body: JSON.stringify({
    task_type: "dental-analysis",
    input_data: "ipfs_hash_here",
    bounty: "0.1",
    timeout: 3600,
  }),
});

const task = await response.json();
console.log("Task created:", task.taskId);
```

---

## 🔒 Security Model

### Data Protection

- **End-to-End Encryption**: AES-256-GCM
- **Zero-Knowledge Proofs**: For privacy-preserving computations
- **Federated Learning**: Training without sharing raw data

### Attack Resistance

- **Sybil Attack Prevention**: Minimum stake requirement (10,000 IDN)
- **Collusion Detection**: Behavioral pattern monitoring
- **Slashing Conditions**: Penalties for malicious behavior

### Audit Program

- **Pre-Launch Audits**: Trail of Bits, CertiK, OpenZeppelin
- **Periodic Audits**: Quarterly security reviews
- **Bug Bounty**: Up to $2M rewards

---

## 📡 Node Operation

See [Node Operation Guide](./integration-guides/node-operation.md) for detailed instructions.

### Minimum Requirements

- **GPU Memory**: 16GB+
- **VRAM**: 8GB+
- **Storage**: 1TB NVMe SSD
- **Network**: 100 Mbps+ connection
- **Stake**: 10,000 IDN minimum

---

## 🧩 Module Development

See [Module Development Guide](./integration-guides/module-development.md) for complete instructions.

### AI Model Interface Standard

```solidity
interface IAIModule {
    function executeTask(
        string memory taskType,
        string memory input
    ) external returns (string memory);

    function getModuleFee() external view returns (uint256);
    function version() external view returns (string memory);
    function supportsTaskType(string memory taskType) external view returns (bool);
}
```

---

## 🔗 Integration Guide

See [Quick Start Guide](./integration-guides/quick-start.md) for step-by-step integration instructions.

---

## 📞 Support

- **Technical Support**: support@mindverse.org
- **Developer Discord**: [Join Discord](https://discord.gg/mindverse-dev)
- **GitHub Issues**: [Report Issues](https://github.com/mindverse/contracts/issues)

---

**Last Updated**: November 2025  
**Version**: 1.0.0
