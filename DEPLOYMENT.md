# Subgraph 部署指南

本指南将帮助您将 LuckyMoney Subgraph 部署到 The Graph 的 Subgraph Studio。

## 前置准备

### 1. 创建 Subgraph Studio 账户

1. 访问 [Subgraph Studio](https://thegraph.com/studio/)
2. 使用钱包连接（MetaMask）
3. 创建新的 Subgraph

### 2. 获取部署密钥

在 Subgraph Studio 中：
1. 选择您创建的 Subgraph
2. 复制 **Deploy Key**
3. 保存此密钥

### 3. 安装 Graph CLI

```bash
npm install -g @graphprotocol/graph-cli
```

## 配置步骤

### 1. 初始化认证

```bash
graph auth YOUR_DEPLOY_KEY
```

将 `YOUR_DEPLOY_KEY` 替换为从 Studio 复制的密钥。

### 2. 更新 `subgraph.yaml` 配置

确保网络设置正确：

```yaml
specVersion: 1.0.0
indexerHints:
  prune: auto
schema:
  file: ./schema.graphql
dataSources:
  - kind: ethereum/contract
    name: LuckyMoney
    network: sepolia  # 改为 sepolia
    source:
      address: "0xYOUR_DEPLOYED_CONTRACT_ADDRESS"
      abi: LuckyMoney
      startBlock: YOUR_DEPLOY_BLOCK  # 设置为合约部署的区块号
    mapping:
      kind: ethereum/events
      apiVersion: 0.0.9
      language: wasm/assemblyscript
      entities:
        - OwnerInitialized
        - LuckyMoneyCreated
        - LuckyMoneyDistributed
      abis:
        - name: LuckyMoney
          file: ./abis/LuckyMoney.json
      eventHandlers:
        - event: OwnerInitialized(indexed address)
          handler: handleOwnerInitialized
        - event: LuckyMoneyCreated(uint256,uint256)
          handler: handleLuckyMoneyCreated
        - event: LuckyMoneyDistributed(indexed address,uint256)
          handler: handleLuckyMoneyDistributed
      file: ./src/lucky-money.ts
```

### 3. 更新 ABI 文件

复制最新的合约 ABI 到 `abis/LuckyMoney.json`：

```bash
cp ../sc-hardhat/artifacts/contracts/LuckyMoney.sol/LuckyMoney.json abis/
```

### 4. 更新 `package.json`

确保 deploy 命令使用 Studio：

```json
{
  "scripts": {
    "codegen": "graph codegen",
    "build": "graph build",
    "deploy": "graph deploy --studio lucky-money",
    "create-local": "graph create --node http://localhost:8020/ lucky-money",
    "deploy-local": "graph deploy --node http://localhost:8020/ --ipfs http://localhost:5001 lucky-money"
  }
}
```

## 部署步骤

### 1. 生成类型

```bash
npm run codegen
```

这会基于 `schema.graphql` 和 ABI 生成 TypeScript 类型。

### 2. 构建 Subgraph

```bash
npm run build
```

验证构建成功，检查 `build/` 目录是否生成。

### 3. 部署到 Studio

```bash
npm run deploy
```

或使用完整命令：

```bash
graph deploy --studio lucky-money
```

部署时会提示输入版本标签，例如：`v0.0.1`

### 4. 等待同步

部署后：
1. 访问 [Subgraph Studio](https://thegraph.com/studio/)
2. 查看您的 Subgraph
3. 等待同步完成（可能需要几分钟）

## 发布到去中心化网络（可选）

### 1. 什么是发布？

- **Studio**: 免费，仅供开发测试
- **去中心化网络**: 需要质押 GRT，生产环境使用

### 2. 发布步骤

在 Subgraph Studio 中：
1. 确保 Subgraph 已完全同步
2. 点击 "Publish" 按钮
3. 质押 GRT（最低 10,000 GRT）
4. 确认交易

### 3. 获取查询 URL

发布后，您会获得：
- **查询 URL**: `https://gateway.thegraph.com/api/[api-key]/subgraphs/id/[subgraph-id]`
- **API Key**: 在 Studio 中创建

## 更新前端配置

### 1. 更新 GraphQL 端点

在 `sc-lucky-money-website/src/config/graph.ts`:

```typescript
import { GraphQLClient } from 'graphql-request'

// 开发环境使用 Studio
const SUBGRAPH_URL = process.env.NEXT_PUBLIC_SUBGRAPH_URL || 
  'https://api.studio.thegraph.com/query/YOUR_ID/lucky-money/version/latest'

// 生产环境使用去中心化网络
// const SUBGRAPH_URL = 'https://gateway.thegraph.com/api/YOUR_API_KEY/subgraphs/id/YOUR_SUBGRAPH_ID'

export const graphClient = new GraphQLClient(SUBGRAPH_URL)
```

### 2. 在 `.env.local` 中配置

创建 `sc-lucky-money-website/.env.local`:

```env
NEXT_PUBLIC_SUBGRAPH_URL=https://api.studio.thegraph.com/query/YOUR_ID/lucky-money/version/latest
```

## 测试 Subgraph

### 1. 在 Studio Playground 测试

访问 Studio 中的 "Playground" 标签，运行查询：

```graphql
{
  luckyMoneyDistributeds(first: 5, orderBy: blockTimestamp, orderDirection: desc) {
    id
    to
    amount
    transactionHash
    blockTimestamp
  }
}
```

### 2. 在前端测试

部署前端后，检查：
- Owner Dashboard 的 "Recent Grabs" 是否显示
- 数据是否实时更新（可能有几秒延迟）

## 常见问题

### 问题：Subgraph 同步卡住

**解决方案**：
1. 检查合约地址是否正确
2. 检查 `startBlock` 是否设置正确
3. 查看 Studio 中的错误日志

### 问题：查询返回空数据

**解决方案**：
1. 确认合约已触发事件
2. 等待几分钟让索引完成
3. 检查 `schema.graphql` 和事件处理器

### 问题：部署失败

**解决方案**：
1. 运行 `npm run codegen` 重新生成类型
2. 检查 ABI 文件是否与合约匹配
3. 确认 Deploy Key 有效

## 监控与维护

### 1. 查看同步状态

在 Studio 中监控：
- 同步进度
- 查询性能
- 错误日志

### 2. 更新 Subgraph

修改代码后：
```bash
npm run codegen
npm run build
npm run deploy
```

输入新的版本号，例如：`v0.0.2`

### 3. 性能优化

- 设置合理的 `startBlock` 减少索引时间
- 使用 `prune: auto` 自动清理旧数据
- 优化查询，避免过度嵌套

## 相关链接

- [Subgraph Studio](https://thegraph.com/studio/)
- [The Graph Docs](https://thegraph.com/docs/)
- [AssemblyScript Docs](https://www.assemblyscript.org/)
- [GraphQL Learning](https://graphql.org/learn/)

## 成本估算

| 环境 | 成本 | 说明 |
|------|------|------|
| Studio (开发) | 免费 | 有查询限制 |
| 去中心化网络 | 10,000+ GRT | 需要质押 GRT |
| 查询费用 | 按查询计费 | 通过 API Key 管理 |
