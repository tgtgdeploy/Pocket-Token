export interface Article {
  id: string;
  title: string;
  titleZh: string;
  excerpt: string;
  excerptZh: string;
  category: string;
  date: string;
  dateZh: string;
  image: string;
  content: string;
  contentZh: string;
}

export const ARTICLES: Article[] = [
  {
    id: "multisig-wallet-scams",
    title: "Multisig Wallet Scams and Prevention Tutorial",
    titleZh: "多签钱包诈骗与防范教程",
    excerpt: "This article explains the two main types of multisig scams — mnemonic leakage and permission modification — along with practical prevention tips and FAQs to help users stay safe.",
    excerptZh: "本文解释了多签诈骗的两种主要类型——助记词泄露和权限修改——以及实用的防范技巧和常见问题解答。",
    category: "security",
    date: "April 14, 2026",
    dateZh: "2026年4月14日",
    image: "/images/blog/what-is-multisig-scam.png",
    content: `## What Is a Multisig Wallet?

A multisig (multi-signature) wallet requires multiple private keys to authorize a transaction. For example, a 2-of-3 multisig wallet requires at least 2 out of 3 designated keys to sign before any funds can move. This design was intended to improve security — but scammers have found ways to exploit it.

## Type 1: Mnemonic Leakage Scams

In this type of scam, a fraudster tricks a victim into revealing their wallet mnemonic phrase (seed phrase). Once the attacker has the mnemonic, they can import the wallet into any app and take full control.

**How it happens:**
- A "customer support" agent asks for your seed phrase to "verify" your account.
- A fake wallet app phishes for your seed phrase during setup.
- A screenshot of your seed phrase is shared unknowingly on social media.

**Prevention:**
- Never share your mnemonic phrase with anyone — not even TokenPocket support.
- Store your seed phrase offline, written on paper, in a secure location.
- Always download TokenPocket from the official website: https://tokenpocket.pro

## Type 2: Permission Modification Scams

This more sophisticated attack doesn't require your seed phrase. Instead, scammers convince victims to sign a transaction that adds the attacker as a co-signer, effectively giving them veto or approval power over all future transactions.

**How it happens:**
- You're lured to a fake DApp or airdrop site.
- The site asks you to "verify" or "authorize" via a wallet signature.
- The transaction modifies your wallet's multisig permissions silently.

**Prevention:**
- Always read transaction details carefully before signing.
- Use TokenPocket's built-in security scanner to check DApp legitimacy.
- Avoid clicking unknown links from Telegram, Discord, or Twitter DMs.

## Frequently Asked Questions

**Q: If I've already been scammed, can I recover my funds?**
A: Unfortunately, blockchain transactions are irreversible. Act quickly — if you still have access to your wallet, transfer remaining funds to a new, secure wallet immediately.

**Q: How do I check if my wallet has been compromised?**
A: Open TokenPocket → Go to your wallet → Check "Permission" settings to see all authorized signers. If you see any unknown addresses, your wallet may be compromised.

**Q: Does TokenPocket offer multisig wallets?**
A: Yes, TokenPocket supports multisig wallets for advanced users who need them. However, for most users, a standard wallet with strong security practices is sufficient.

## Summary

Multisig scams target both new and experienced crypto users. The golden rule: never share your mnemonic phrase, and always verify what you're signing before confirming any transaction. Stay safe with TokenPocket's built-in security features and always download from official sources.`,
    contentZh: `## 什么是多签钱包？

多签（多重签名）钱包需要多个私钥才能授权交易。例如，2-of-3 的多签钱包至少需要 3 个指定密钥中的 2 个签名，资金才能转移。这种设计旨在提高安全性——但骗子已经找到了利用它的方法。

## 类型一：助记词泄露诈骗

在这种诈骗中，骗子诱骗受害者泄露钱包助记词（种子短语）。一旦攻击者获得助记词，就可以将钱包导入任何应用程序并完全控制。

**常见手段：**
- "客服人员"要求提供助记词来"验证"账户。
- 虚假钱包应用在设置过程中钓鱼获取助记词。
- 不小心在社交媒体上分享了助记词截图。

**防范措施：**
- 永远不要与任何人分享助记词——包括 TokenPocket 客服。
- 将助记词离线存储，写在纸上，放在安全的地方。
- 始终从官方网站下载 TokenPocket：https://tokenpocket.pro

## 类型二：权限修改诈骗

这种更复杂的攻击不需要你的助记词。相反，骗子说服受害者签署一笔交易，将攻击者添加为联合签名人，从而实际上获得了对所有未来交易的否决权或批准权。

**常见手段：**
- 被诱导进入虚假 DApp 或空投网站。
- 该网站要求通过钱包签名进行"验证"或"授权"。
- 交易悄悄修改了钱包的多签权限。

**防范措施：**
- 签名前始终仔细阅读交易详情。
- 使用 TokenPocket 内置安全扫描器检查 DApp 合法性。
- 避免点击来自 Telegram、Discord 或 Twitter 私信的未知链接。

## 常见问题解答

**问：如果我已经被骗了，能找回资金吗？**
答：很遗憾，区块链交易不可逆转。立即行动——如果你仍能访问钱包，请立即将剩余资金转移到新的安全钱包中。

**问：如何检查我的钱包是否已被入侵？**
答：打开 TokenPocket → 进入你的钱包 → 检查"权限"设置查看所有已授权签名人。如果看到任何未知地址，你的钱包可能已被入侵。

**问：TokenPocket 是否提供多签钱包？**
答：是的，TokenPocket 支持需要多签钱包的高级用户。但对于大多数用户来说，具有强大安全实践的标准钱包已经足够。

## 总结

多签诈骗针对新手和有经验的加密货币用户。黄金法则：永远不要分享助记词，在确认任何交易之前始终验证你正在签署的内容。利用 TokenPocket 的内置安全功能保持安全，并始终从官方渠道下载。`,
  },
  {
    id: "eip-7702-batch-approval-scams",
    title: "EIP-7702 Batch Approval Scams and Prevention Guide",
    titleZh: "EIP-7702 批量授权诈骗与防范指南",
    excerpt: "This article provides a detailed breakdown of EIP-7702 principles, common scam tactics, real cases, and practical prevention methods to help users stay safe.",
    excerptZh: "本文详细介绍了 EIP-7702 原理、常见诈骗手段、真实案例及实用防范方法，帮助用户保持安全。",
    category: "security",
    date: "April 8, 2026",
    dateZh: "2026年4月8日",
    image: "/images/blog/eip-7702-batch-approval-scam-and-prevention-guide.png",
    content: `## What Is EIP-7702?

EIP-7702 is an Ethereum Improvement Proposal that enables Externally Owned Accounts (EOAs) — regular wallets — to temporarily behave like smart contract accounts. It was introduced as part of the Pectra upgrade and allows users to delegate their wallet's execution logic to a smart contract for a single transaction.

While this unlocks powerful features like gas sponsorship, batch transactions, and account abstraction, it also introduces a new attack surface that scammers are already exploiting.

## How Batch Approval Scams Work

Attackers create malicious contracts that, when authorized via EIP-7702, execute multiple token approvals in a single transaction. The victim thinks they are approving one small action, but the contract silently drains all tokens in their wallet.

**Step-by-step attack flow:**
1. Victim visits a fake airdrop or DeFi site.
2. Site prompts "Connect wallet and claim your tokens."
3. Victim signs what appears to be a simple authorization.
4. Behind the scenes, EIP-7702 delegation transfers all token spending rights to the attacker.
5. Attacker drains the wallet in a follow-up transaction.

## Real Cases

**Case 1 — Fake Airdrop Site (March 2026):**
A user lost $18,000 in USDT after clicking a fake "TokenPocket Anniversary Airdrop" link shared on Telegram. The site used EIP-7702 to batch-approve all tokens to the attacker's address.

**Case 2 — Discord DM Attack (February 2026):**
A DeFi community member was tricked via Discord DM into clicking a "whitelist verification" link. The site executed a batch approval that cleared $45,000 in ETH and stablecoins.

## How to Protect Yourself

1. **Read every transaction detail** — EIP-7702 delegations will appear in the "Authorization" section of your wallet's transaction confirmation.
2. **Use TokenPocket's Risk Scanner** — TokenPocket automatically flags suspicious EIP-7702 delegations.
3. **Revoke unused permissions** — Regularly check and revoke token approvals via TokenPocket's Approval Detector tool.
4. **Never trust unsolicited links** — Legitimate projects don't send airdrop claims via DM.
5. **Verify contract addresses** — Before signing, check the contract address on a block explorer.

## TokenPocket's Protection Features

TokenPocket has implemented multiple safeguards against EIP-7702 abuse:
- **Real-time risk detection** alerts you before signing suspicious delegations.
- **Batch approval visualization** shows exactly which tokens are being approved.
- **Contract verification badge** shows whether a contract is verified and trusted.

Stay vigilant. The technology evolves, and so do the scams.`,
    contentZh: `## 什么是 EIP-7702？

EIP-7702 是一个以太坊改进提案，使外部拥有账户（EOA）——即普通钱包——能够在单笔交易中临时表现为智能合约账户。它作为 Pectra 升级的一部分引入，允许用户将钱包的执行逻辑委托给智能合约用于单笔交易。

虽然这解锁了 Gas 赞助、批量交易和账户抽象等强大功能，但也引入了骗子已经在利用的新攻击面。

## 批量授权诈骗的运作方式

攻击者创建恶意合约，通过 EIP-7702 授权后，可以在单笔交易中执行多个代币授权。受害者以为只批准了一个小操作，但合约悄悄清空了钱包中的所有代币。

**攻击步骤：**
1. 受害者访问虚假空投或 DeFi 网站。
2. 网站提示"连接钱包并领取代币。"
3. 受害者签署了看似简单的授权。
4. 在幕后，EIP-7702 委托将所有代币消费权转移给攻击者。
5. 攻击者在后续交易中清空钱包。

## 真实案例

**案例一——虚假空投网站（2026年3月）：**
一位用户在点击 Telegram 上分享的虚假"TokenPocket 周年空投"链接后损失了价值 $18,000 的 USDT。该网站使用 EIP-7702 将所有代币批量授权给攻击者地址。

**案例二——Discord 私信攻击（2026年2月）：**
一位 DeFi 社区成员通过 Discord 私信被诱骗点击"白名单验证"链接，导致价值 $45,000 的 ETH 和稳定币被清空。

## 如何保护自己

1. **阅读每笔交易详情** — EIP-7702 委托将出现在钱包交易确认的"授权"部分。
2. **使用 TokenPocket 风险扫描器** — TokenPocket 会自动标记可疑的 EIP-7702 委托。
3. **撤销未使用的权限** — 通过 TokenPocket 的授权检测工具定期检查并撤销代币授权。
4. **不信任主动发来的链接** — 合法项目不会通过私信发送空投领取链接。
5. **验证合约地址** — 签名前在区块浏览器上检查合约地址。

## TokenPocket 的保护功能

TokenPocket 已对 EIP-7702 滥用实施多项保护措施：
- **实时风险检测**在签署可疑委托前发出警告。
- **批量授权可视化**显示哪些代币正在被授权。
- **合约验证徽章**显示合约是否经过验证和可信。

保持警惕。技术在发展，诈骗也在演变。`,
  },
  {
    id: "zero-gas-usdc-polygon",
    title: "TokenPocket Now Supports Zero-Gas USDC Transfers on Polygon",
    titleZh: "TokenPocket 现支持 Polygon 上的零 Gas USDC 转账",
    excerpt: "TokenPocket now supports zero-gas USDC transfers on Polygon! Send USDC without holding any POL for gas fees. Learn how to enable the feature.",
    excerptZh: "TokenPocket 现已支持 Polygon 上的零 Gas USDC 转账！无需持有任何 POL 作为 Gas 费用即可发送 USDC。",
    category: "announcement",
    date: "April 2, 2026",
    dateZh: "2026年4月2日",
    image: "/images/blog/tokenpocket-now-supports-zero-gas-usdc-transfers-on-polygon.png",
    content: `## Big News for Polygon Users

TokenPocket is proud to announce full support for **zero-gas USDC transfers on Polygon**. This means you can now send USDC to anyone on the Polygon network without needing to hold POL (the native gas token) in your wallet.

This feature is powered by Polygon's EIP-3009 implementation, which allows USDC transfers to be paid for by the recipient or a gas relayer, rather than the sender.

## How It Works

Traditional token transfers on any blockchain require the sender to pay gas fees in the network's native currency. On Polygon, that's POL. If you only have USDC in your wallet, you're stuck — you can't send it without POL for gas.

Zero-gas transfers solve this by using a **meta-transaction** model:
1. You sign a transfer authorization (no gas required from you).
2. A gas relayer submits the transaction on your behalf and pays the POL gas fee.
3. A small fee is deducted from your USDC transfer to compensate the relayer.
4. Your USDC arrives at the destination — no POL needed.

## How to Use It in TokenPocket

1. Open TokenPocket and select your Polygon wallet.
2. Tap on your USDC balance to open the transfer screen.
3. Enter the recipient address and amount.
4. You'll see a "Zero Gas Transfer" toggle — enable it.
5. Review the small service fee (typically < $0.01).
6. Confirm and sign — done!

## Why This Matters

This feature is especially useful for:
- **New users** who just received USDC as their first crypto asset.
- **DeFi users** who have converted all their POL to stablecoins.
- **Businesses** paying employees or contractors in USDC.
- Anyone who wants to simplify onboarding without managing multiple tokens.

## Supported Networks

Zero-gas stablecoin transfers are currently supported on:
- ✅ Polygon (USDC)
- ✅ Solana (USDC via Gasless)
- 🔜 Base (Coming Soon)
- 🔜 Arbitrum (Coming Soon)

## Get Started

Update TokenPocket to the latest version (v2.19.2 or higher) to access this feature. Available on Android, iOS, and the browser extension.`,
    contentZh: `## Polygon 用户的重大消息

TokenPocket 很高兴宣布全面支持 **Polygon 上的零 Gas USDC 转账**。这意味着你现在可以在 Polygon 网络上向任何人发送 USDC，而无需在钱包中持有 POL（原生 Gas 代币）。

此功能由 Polygon 的 EIP-3009 实现提供支持，允许 USDC 转账的 Gas 费用由接收方或 Gas 中继器支付，而非发送方。

## 工作原理

任何区块链上的传统代币转账都需要发送方以网络原生货币支付 Gas 费用。在 Polygon 上，这就是 POL。如果你的钱包中只有 USDC，你就陷入困境——没有 POL 用于 Gas，你无法发送它。

零 Gas 转账通过**元交易**模型解决了这个问题：
1. 你签署转账授权（不需要你支付 Gas）。
2. Gas 中继器代表你提交交易并支付 POL Gas 费用。
3. 从你的 USDC 转账中扣除一小笔费用作为对中继器的补偿。
4. 你的 USDC 到达目的地——不需要 POL！

## 如何在 TokenPocket 中使用

1. 打开 TokenPocket 并选择你的 Polygon 钱包。
2. 点击你的 USDC 余额打开转账界面。
3. 输入接收方地址和金额。
4. 你会看到"零 Gas 转账"开关——启用它。
5. 查看小额服务费（通常 < $0.01）。
6. 确认并签名——完成！

## 为什么这很重要

此功能对以下用户特别有用：
- **新用户**，刚收到 USDC 作为第一笔加密资产的用户。
- **DeFi 用户**，已将所有 POL 转换为稳定币的用户。
- **企业**，以 USDC 向员工或承包商付款的企业。
- 任何想要简化入门流程而无需管理多种代币的用户。

## 支持的网络

零 Gas 稳定币转账目前支持：
- ✅ Polygon（USDC）
- ✅ Solana（通过 Gasless 的 USDC）
- 🔜 Base（即将推出）
- 🔜 Arbitrum（即将推出）

## 开始使用

将 TokenPocket 更新至最新版本（v2.19.2 或更高版本）即可使用此功能。支持 Android、iOS 和浏览器扩展。`,
  },
  {
    id: "what-is-defi",
    title: "What is DeFi? A Beginner's Guide",
    titleZh: "什么是 DeFi？去中心化金融入门指南",
    excerpt: "DeFi (Decentralized Finance) refers to financial services built on blockchain technology. This guide introduces the basics of DeFi for beginners.",
    excerptZh: "DeFi（去中心化金融）是指建立在区块链技术上的金融服务。本文为初学者介绍 DeFi 的基础知识。",
    category: "defi",
    date: "March 28, 2026",
    dateZh: "2026年3月28日",
    image: "/images/blog/what-is-defi.png",
    content: `## Introduction to DeFi

**Decentralized Finance (DeFi)** is a financial ecosystem built on public blockchains — primarily Ethereum — that replicates and improves upon traditional financial services without relying on central intermediaries like banks, brokers, or exchanges.

Instead of trusting a company to hold your money, DeFi uses **smart contracts** — self-executing code on the blockchain — to manage funds automatically and transparently.

## Core DeFi Concepts

### Lending & Borrowing
Protocols like Aave and Compound let you lend your crypto to earn interest, or borrow against your crypto as collateral — without a credit check or bank approval.

### Decentralized Exchanges (DEX)
Platforms like Uniswap and SushiSwap allow you to trade tokens directly from your wallet using **automated market makers (AMMs)** instead of a traditional order book.

### Yield Farming & Liquidity Mining
Provide liquidity to a DEX and earn a share of trading fees plus additional token rewards. This is called "yield farming" — the practice of maximizing returns by moving funds between protocols.

### Stablecoins
DeFi relies heavily on stablecoins like USDT, USDC, and DAI — cryptocurrencies pegged to the value of the US dollar — for trading, lending, and saving without price volatility.

## Why DeFi Matters

- **Permissionless**: Anyone with an internet connection can access DeFi — no ID, no credit check, no approval needed.
- **Transparent**: All transactions are recorded on a public blockchain that anyone can audit.
- **Non-custodial**: You always control your own funds. No bank can freeze your account.
- **Composable**: DeFi protocols can be combined like "money legos" to create complex financial products.

## Getting Started with DeFi on TokenPocket

1. **Get a wallet** — Download TokenPocket and create or import a wallet.
2. **Get some ETH** — You'll need ETH (or another native token) for gas fees.
3. **Connect to a DApp** — Open the DApp browser in TokenPocket and explore DeFi protocols.
4. **Start small** — Only invest what you can afford to lose. DeFi carries smart contract and market risks.

## Key Risks to Understand

- **Smart contract bugs** — Code can have vulnerabilities that attackers exploit.
- **Impermanent loss** — Providing liquidity can result in losses compared to simply holding tokens.
- **Rug pulls** — Some projects exit scam after raising funds.
- **Gas fees** — On Ethereum, transactions can be expensive during peak usage.

DeFi is powerful, but it requires education and caution. Use trusted tools like TokenPocket's built-in risk scanner to stay safe.`,
    contentZh: `## DeFi 简介

**去中心化金融（DeFi）**是建立在公共区块链——主要是以太坊——上的金融生态系统，无需依赖银行、经纪商或交易所等中央中介机构，即可复制并改进传统金融服务。

DeFi 不是将资金信任给某家公司，而是使用**智能合约**——区块链上的自执行代码——来自动、透明地管理资金。

## 核心 DeFi 概念

### 借贷
Aave 和 Compound 等协议让你借出加密货币赚取利息，或以加密货币为抵押进行借贷——无需信用检查或银行批准。

### 去中心化交易所（DEX）
Uniswap 和 SushiSwap 等平台允许你直接从钱包中使用**自动做市商（AMM）**而非传统订单簿交易代币。

### 收益耕作和流动性挖矿
向 DEX 提供流动性，赚取交易费分成和额外代币奖励。这称为"收益耕作"——通过在协议之间转移资金来最大化收益的实践。

### 稳定币
DeFi 在交易、借贷和储蓄时大量依赖稳定币，如 USDT、USDC 和 DAI——与美元价值挂钩的加密货币，没有价格波动。

## 为什么 DeFi 重要

- **无需许可**：任何有互联网连接的人都可以访问 DeFi——无需身份证、无信用检查、无需审批。
- **透明**：所有交易都记录在任何人都可以审计的公共区块链上。
- **非托管**：你始终控制自己的资金。没有银行可以冻结你的账户。
- **可组合**：DeFi 协议可以像"货币乐高"一样组合，创造复杂的金融产品。

## 在 TokenPocket 上开始使用 DeFi

1. **获取钱包** — 下载 TokenPocket，创建或导入钱包。
2. **获取一些 ETH** — 你需要 ETH（或其他原生代币）支付 Gas 费用。
3. **连接 DApp** — 在 TokenPocket 中打开 DApp 浏览器，探索 DeFi 协议。
4. **从小额开始** — 只投入你能承受损失的金额。DeFi 存在智能合约和市场风险。

## 需要了解的主要风险

- **智能合约漏洞** — 代码可能存在攻击者利用的漏洞。
- **无常损失** — 与单纯持有代币相比，提供流动性可能导致损失。
- **跑路骗局** — 一些项目在筹集资金后卷款跑路。
- **Gas 费用** — 在以太坊上，高峰期交易可能非常昂贵。

DeFi 功能强大，但需要教育和谨慎。使用 TokenPocket 内置风险扫描器等可信工具保持安全。`,
  },
  {
    id: "zero-gas-stablecoin-transfers",
    title: "How to Use Zero-Gas Stablecoin Transfers",
    titleZh: "如何使用零 Gas 稳定币转账",
    excerpt: "Learn how to take advantage of zero-gas stablecoin transfers on TokenPocket for seamless, low-cost transactions across multiple networks.",
    excerptZh: "了解如何利用 TokenPocket 上的零 Gas 稳定币转账进行无缝、低成本的多网络交易。",
    category: "guide",
    date: "March 20, 2026",
    dateZh: "2026年3月20日",
    image: "/images/blog/how-to-use-zero-gas-stablecoin-transfers-service.png",
    content: `## Overview

One of the most common frustrations in crypto is needing native tokens just to move your stablecoins. TokenPocket's zero-gas stablecoin transfer feature eliminates this barrier by letting you send USDC, USDT, and other supported stablecoins without holding any native gas tokens.

## Supported Stablecoins and Networks

| Network | Stablecoin | Status |
|---------|-----------|--------|
| Polygon | USDC | ✅ Live |
| Solana | USDC | ✅ Live |
| Ethereum | USDC | ✅ Live |
| BSC | USDT | ✅ Live |
| Base | USDC | 🔜 Soon |

## Step-by-Step Guide

### Step 1: Update TokenPocket
Make sure you're running TokenPocket v2.19.2 or later. You can check your version in Settings → About.

### Step 2: Select Your Wallet
Open TokenPocket and switch to the wallet/network that supports zero-gas transfers (e.g., your Polygon wallet).

### Step 3: Initiate a Transfer
- Tap your USDC balance.
- Tap "Send" / "Transfer."
- Enter the recipient's wallet address and the amount.

### Step 4: Enable Zero-Gas Mode
- Below the amount field, you'll see a **"Zero Gas Transfer"** toggle.
- Tap to enable it. A small service fee estimate will appear (usually $0.001–$0.01).

### Step 5: Review and Confirm
- Double-check the recipient address, amount, and fee.
- Tap "Confirm" and sign with your biometric or PIN.
- Done! Your stablecoin is on its way.

## Understanding the Fee

The zero-gas service uses a **gas relay network**. Here's what happens:
1. You sign a gasless transfer authorization.
2. A relay node broadcasts the transaction and pays the network gas fee.
3. A tiny relay fee (in the stablecoin itself) is deducted from your transfer.

This fee is always shown upfront before you confirm — no surprises.

## Tips for Best Results

- **Use during off-peak hours** for the lowest relay fees.
- **Batch multiple transfers** when possible using BatchSender.
- **Bookmark trusted addresses** in TokenPocket's address book to avoid errors.
- **Keep a small gas reserve** if you frequently interact with DApps (zero-gas only applies to stablecoin transfers, not DApp interactions).

## Troubleshooting

**"Zero Gas Transfer not available"** — The feature may not be available for your specific stablecoin/network combination yet. Check the supported list above.

**Transaction stuck / pending** — This is rare with relay networks. If it happens, wait 10 minutes and check the block explorer. Contact TokenPocket support if still stuck after 30 minutes.`,
    contentZh: `## 概述

加密货币中最常见的困扰之一就是需要原生代币才能转移稳定币。TokenPocket 的零 Gas 稳定币转账功能消除了这一障碍，让你无需持有任何原生 Gas 代币即可发送 USDC、USDT 和其他支持的稳定币。

## 支持的稳定币和网络

| 网络 | 稳定币 | 状态 |
|------|--------|------|
| Polygon | USDC | ✅ 已上线 |
| Solana | USDC | ✅ 已上线 |
| Ethereum | USDC | ✅ 已上线 |
| BSC | USDT | ✅ 已上线 |
| Base | USDC | 🔜 即将推出 |

## 分步操作指南

### 第一步：更新 TokenPocket
确保你运行的是 TokenPocket v2.19.2 或更高版本。你可以在设置 → 关于中查看版本。

### 第二步：选择钱包
打开 TokenPocket，切换到支持零 Gas 转账的钱包/网络（例如你的 Polygon 钱包）。

### 第三步：发起转账
- 点击你的 USDC 余额。
- 点击"发送" / "转账"。
- 输入收款方钱包地址和金额。

### 第四步：启用零 Gas 模式
- 在金额字段下方，你会看到**"零 Gas 转账"**开关。
- 点击启用。会出现小额服务费估算（通常 $0.001–$0.01）。

### 第五步：审查并确认
- 仔细检查收款方地址、金额和费用。
- 点击"确认"，用生物识别或 PIN 码签名。
- 完成！你的稳定币正在传输中。

## 了解费用

零 Gas 服务使用**Gas 中继网络**。工作原理如下：
1. 你签署无 Gas 转账授权。
2. 中继节点广播交易并支付网络 Gas 费用。
3. 从你的转账中扣除少量中继费（以稳定币本身计）。

此费用在确认前始终提前显示——没有意外。

## 最佳使用技巧

- **在非高峰时段使用**以获得最低中继费。
- 尽可能使用 BatchSender **批量处理多笔转账**。
- 在 TokenPocket 地址簿中**收藏常用地址**以避免错误。
- 如果经常与 DApp 交互，**保留少量 Gas 储备**（零 Gas 仅适用于稳定币转账，不适用于 DApp 交互）。

## 故障排除

**"零 Gas 转账不可用"** — 该功能可能尚不支持你的特定稳定币/网络组合。请检查上方的支持列表。

**交易卡住/待处理** — 使用中继网络时这种情况很少发生。如果发生，等待 10 分钟并检查区块浏览器。如果 30 分钟后仍然卡住，请联系 TokenPocket 支持。`,
  },
  {
    id: "what-is-blockchain",
    title: "What is Blockchain? A Complete Introduction",
    titleZh: "什么是区块链？完整介绍",
    excerpt: "Blockchain is a distributed ledger technology that powers cryptocurrencies and decentralized applications. This article explains how it works.",
    excerptZh: "区块链是一种分布式账本技术，为加密货币和去中心化应用提供支持。本文解释了其工作原理。",
    category: "basic",
    date: "March 15, 2026",
    dateZh: "2026年3月15日",
    image: "/images/blog/what-is-block-chain.png",
    content: `## What is a Blockchain?

A **blockchain** is a type of database that stores information in a chain of blocks, where each block contains a list of transactions. Once data is recorded in a block and the block is added to the chain, it becomes extremely difficult to alter or delete — making blockchains highly trustworthy for recording value and agreements.

Unlike traditional databases controlled by a single company or authority, a blockchain is **distributed** — copies of it exist simultaneously on thousands of computers (called nodes) around the world.

## How a Block is Created

1. **Transactions are broadcast**: When you send cryptocurrency, your transaction is announced to the network.
2. **Validation**: Network nodes (validators or miners) verify that the transaction is legitimate — that you actually own the funds you're sending.
3. **Block formation**: Valid transactions are grouped into a block.
4. **Consensus**: The network agrees on the block through a consensus mechanism (Proof of Work or Proof of Stake).
5. **Chain addition**: The block is added to the chain with a cryptographic link to the previous block.

## Key Properties

### Immutability
Once a transaction is confirmed and buried under multiple blocks, altering it would require redoing all the computational work for every subsequent block — practically impossible on major blockchains.

### Transparency
Every transaction on a public blockchain is visible to anyone. You can look up any wallet address on Ethereum, Bitcoin, or other chains using block explorers.

### Decentralization
No single entity controls the blockchain. Even the original creators can't unilaterally change the rules without consensus from the network.

## Types of Blockchains

- **Public blockchains** (Bitcoin, Ethereum): Open to anyone, fully transparent.
- **Private blockchains**: Access-restricted, used by enterprises.
- **Consortium blockchains**: Controlled by a group of organizations.
- **Layer 2 networks**: Built on top of Layer 1 chains to improve scalability (e.g., Polygon, Arbitrum, Optimism).

## Blockchain vs. Cryptocurrency

Blockchain is the **technology**. Cryptocurrency is one **application** of that technology. Bitcoin uses blockchain to record transactions. But blockchain can also record contracts (Ethereum), supply chain data, medical records, voting records, and much more.

## Getting Started

TokenPocket supports 20+ public blockchains, making it easy to explore the entire ecosystem from one app. Download TokenPocket and start your blockchain journey today.`,
    contentZh: `## 什么是区块链？

**区块链**是一种以区块链式存储信息的数据库，每个区块包含一系列交易记录。一旦数据被记录在区块中并添加到链上，就极难更改或删除——这使区块链在记录价值和协议方面具有高度可信性。

与由单一公司或机构控制的传统数据库不同，区块链是**分布式的**——它的副本同时存在于世界各地数千台计算机（称为节点）上。

## 区块是如何创建的

1. **广播交易**：当你发送加密货币时，你的交易会被广播到网络中。
2. **验证**：网络节点（验证者或矿工）验证交易的合法性——确认你确实拥有你要发送的资金。
3. **区块形成**：有效交易被分组到一个区块中。
4. **共识**：网络通过共识机制（工作量证明或权益证明）对区块达成一致。
5. **链接添加**：该区块通过与前一区块的加密链接被添加到链上。

## 主要特性

### 不可篡改性
一旦交易被确认并被多个区块覆盖，更改它就需要重做所有后续区块的计算工作——在主要区块链上实际上是不可能的。

### 透明性
公共区块链上的每笔交易对任何人都可见。你可以使用区块浏览器查询以太坊、比特币或其他链上的任何钱包地址。

### 去中心化
没有单一实体控制区块链。即使是最初的创建者也无法在没有网络共识的情况下单方面更改规则。

## 区块链类型

- **公共区块链**（比特币、以太坊）：对任何人开放，完全透明。
- **私有区块链**：访问受限，由企业使用。
- **联盟区块链**：由一组组织控制。
- **Layer 2 网络**：建立在 Layer 1 链之上以提高可扩展性（例如 Polygon、Arbitrum、Optimism）。

## 区块链与加密货币

区块链是**技术**。加密货币是该技术的一种**应用**。比特币使用区块链记录交易。但区块链还可以记录合约（以太坊）、供应链数据、医疗记录、投票记录等更多内容。

## 开始使用

TokenPocket 支持 20 多条公共区块链，让你可以从一个应用轻松探索整个生态系统。立即下载 TokenPocket，开启你的区块链之旅。`,
  },
  {
    id: "what-is-x402",
    title: "What is X402? The New Payment Protocol",
    titleZh: "什么是 X402？新支付协议介绍",
    excerpt: "X402 is a new open standard for machine-to-machine payments on the internet. Learn how it works and why it matters for Web3.",
    excerptZh: "X402 是互联网机器间支付的新开放标准。了解它的工作原理以及它对 Web3 的重要性。",
    category: "basic",
    date: "March 10, 2026",
    dateZh: "2026年3月10日",
    image: "/images/blog/what-is-x402.png",
    content: `## What is X402?

**X402** is an open internet standard that enables native, programmable payments between machines, APIs, and AI agents using stablecoins on public blockchains. The name references **HTTP 402 "Payment Required"** — a status code that has been reserved in the HTTP spec since 1991 but never officially implemented until now.

X402 turns the web's long-dormant payment status code into a fully functional payment layer for the modern internet.

## Why It Matters

The internet was built for information exchange, not value exchange. Today, every online payment requires complex integrations: payment processors, bank accounts, KYC verification, chargebacks, and more.

X402 changes this by making payment as simple as an HTTP request. For example: a client sends a GET request to a premium endpoint, receives a 402 response with a payment address and price (e.g. 0.01 USDC), then re-sends the request with a signed USDC payment attached — and instantly receives a 200 OK with the requested data.

## Key Use Cases

### 1. AI Agent Payments
AI agents and autonomous bots can pay for APIs, compute, data feeds, and services without human intervention. This is critical for the emerging "agentic web."

### 2. Micropayments
Pay per article, per API call, per minute of streaming — without subscriptions or accounts. X402 makes $0.001 payments economically viable.

### 3. API Monetization
Developers can instantly monetize any API endpoint by adding X402 support — no payment processor setup required.

### 4. Cross-Border Payments
Stablecoins settle in seconds, anywhere in the world, with minimal fees — making X402 ideal for global commerce.

## How TokenPocket Supports X402

TokenPocket is building native X402 support into the wallet SDK, enabling:
- **Seamless in-app payments** triggered by X402-enabled DApps.
- **AI agent wallets** that can autonomously authorize small X402 payments.
- **Spending limits** so users can set per-app or per-day X402 budget caps.

## The Road Ahead

X402 is still early. Coinbase launched the open standard in 2025, and adoption is growing rapidly across the developer community. We expect X402 to become as ubiquitous as HTTPS within the next few years.

Stay tuned to the TokenPocket blog for updates as we roll out X402 features.`,
    contentZh: `## 什么是 X402？

**X402** 是一个开放的互联网标准，使机器、API 和 AI 代理能够使用公共区块链上的稳定币进行原生、可编程的相互支付。该名称参考了 **HTTP 402"需要付款"**——这是自 1991 年以来一直保留在 HTTP 规范中但从未正式实施的状态码，直到现在。

X402 将网络长期休眠的支付状态码转变为现代互联网的完整支付层。

## 为什么重要

互联网是为信息交换而建立的，而非价值交换。如今，每次网络支付都需要复杂的集成：支付处理商、银行账户、KYC 验证、退款等。

X402 通过使支付像 HTTP 请求一样简单来改变这一切。例如：客户端向高级接口发送 GET 请求，收到包含付款地址和价格（如 0.01 USDC）的 402 响应，然后附带已签名的 USDC 付款重新发送请求——立即收到 200 OK 和请求的数据。

## 主要使用场景

### 1. AI 代理支付
AI 代理和自主机器人可以无需人工干预地为 API、计算、数据源和服务付费。这对于新兴的"代理网络"至关重要。

### 2. 微支付
按文章、按 API 调用、按流媒体分钟付费——无需订阅或账户。X402 使 $0.001 的支付在经济上可行。

### 3. API 货币化
开发者可以通过添加 X402 支持立即将任何 API 端点货币化——无需设置支付处理商。

### 4. 跨境支付
稳定币在世界任何地方几秒内结算，费用极低——使 X402 成为全球商务的理想选择。

## TokenPocket 如何支持 X402

TokenPocket 正在将原生 X402 支持构建到钱包 SDK 中，实现：
- 由支持 X402 的 DApp 触发的**无缝应用内支付**。
- 可自主授权小额 X402 支付的 **AI 代理钱包**。
- **支出限额**，让用户可以设置每个应用或每天的 X402 预算上限。

## 未来展望

X402 仍处于早期阶段。Coinbase 于 2025 年发布了开放标准，开发者社区的采用正在迅速增长。我们预计 X402 将在未来几年内像 HTTPS 一样无处不在。

关注 TokenPocket 博客，了解我们推出 X402 功能的最新动态。`,
  },
  {
    id: "liquidity-mining",
    title: "Liquidity Mining Tutorial: How to Earn with LP",
    titleZh: "流动性挖矿教程：如何通过 LP 获益",
    excerpt: "Liquidity mining lets you earn rewards by providing liquidity to DeFi protocols. This tutorial walks you through the full process step by step.",
    excerptZh: "流动性挖矿让您通过向 DeFi 协议提供流动性来获得奖励。本教程带您逐步了解全过程。",
    category: "defi",
    date: "March 5, 2026",
    dateZh: "2026年3月5日",
    image: "/images/blog/liquidity-mining.png",
    content: `## What is Liquidity Mining?

**Liquidity mining** (also called yield farming) is the process of earning rewards by providing crypto assets to a decentralized exchange (DEX) or lending protocol. In return for locking up your tokens as liquidity, you receive **LP (Liquidity Provider) tokens** and earn a share of the trading fees — plus often additional token incentives.

## How Liquidity Pools Work

A **liquidity pool** is a smart contract holding two (or more) tokens that traders can swap between. For example, an ETH/USDC pool:
- Trader wants to swap USDC for ETH → Pool sends ETH, receives USDC.
- Trader pays a fee (typically 0.3%) that goes to liquidity providers.

You, as a liquidity provider (LP), deposit equal values of both tokens. In exchange, you receive LP tokens representing your share of the pool.

## Step-by-Step: Providing Liquidity on Uniswap via TokenPocket

### Step 1: Prepare Your Tokens
You'll need equal values of two tokens (e.g., $500 ETH + $500 USDC for an ETH/USDC pool).

### Step 2: Open the DApp Browser
- Open TokenPocket → Tap "Discover" → Search for "Uniswap".
- Or go directly to app.uniswap.org.

### Step 3: Connect Your Wallet
- Tap "Connect Wallet" on Uniswap.
- Select "TokenPocket" from the wallet list.
- Approve the connection.

### Step 4: Navigate to "Pool"
- Tap "Pool" in the top navigation.
- Tap "New Position" or "Add Liquidity."

### Step 5: Select Your Pair and Fee Tier
- Select your token pair (e.g., ETH + USDC).
- Choose fee tier: 0.05% (stable pairs), 0.3% (most pairs), or 1% (exotic pairs).

### Step 6: Set Price Range (Uniswap v3)
- Uniswap v3 uses **concentrated liquidity** — you specify a price range where your liquidity is active.
- Wider range = less risk of going "out of range", but lower capital efficiency.
- Narrower range = higher fee APY, but requires more active management.

### Step 7: Deposit and Confirm
- Enter the deposit amount.
- Review the estimated APY and fees.
- Tap "Add" and confirm the transaction in TokenPocket.

## Understanding Impermanent Loss

**Impermanent loss** occurs when the price ratio of your deposited tokens changes after you deposit. The greater the divergence, the greater the loss compared to simply holding the tokens.

**Example:**
- You deposit 1 ETH ($2,000) + 2,000 USDC at 50/50.
- ETH price rises to $4,000.
- Due to arbitrage, the pool rebalances. You now have ~0.707 ETH + ~2,828 USDC = $5,656.
- If you had just held: 1 ETH ($4,000) + 2,000 USDC = $6,000.
- Impermanent loss: ~$344 (5.7%).

This loss is "impermanent" because if prices return to the original ratio, it disappears. But it becomes permanent when you withdraw.

## Tips to Maximize Returns

1. **Choose stable pairs** (USDC/USDT) for minimal impermanent loss.
2. **Provide liquidity during high-volume periods** (bull markets) to maximize fee income.
3. **Compound your rewards** regularly by reinvesting earned fees.
4. **Use TokenPocket's DeFi dashboard** to track your LP positions and APY in real time.`,
    contentZh: `## 什么是流动性挖矿？

**流动性挖矿**（也称为收益耕作）是通过向去中心化交易所（DEX）或借贷协议提供加密资产来赚取奖励的过程。作为将代币锁定为流动性的回报，你会收到 **LP（流动性提供者）代币**，并赚取交易费分成——通常还有额外的代币激励。

## 流动性池的工作原理

**流动性池**是一个持有两种（或更多）代币的智能合约，交易者可以在其中相互交换。例如 ETH/USDC 池：
- 交易者想用 USDC 换 ETH → 池子发送 ETH，收取 USDC。
- 交易者支付费用（通常为 0.3%），这笔费用归流动性提供者所有。

作为流动性提供者（LP），你存入等值的两种代币。作为交换，你收到代表你在池中份额的 LP 代币。

## 分步指南：通过 TokenPocket 在 Uniswap 上提供流动性

### 第一步：准备代币
你需要等值的两种代币（例如，为 ETH/USDC 池准备价值 $500 的 ETH + $500 的 USDC）。

### 第二步：打开 DApp 浏览器
- 打开 TokenPocket → 点击"发现" → 搜索"Uniswap"。
- 或直接访问 app.uniswap.org。

### 第三步：连接钱包
- 在 Uniswap 上点击"连接钱包"。
- 从钱包列表中选择"TokenPocket"。
- 批准连接。

### 第四步：导航至"池"
- 点击顶部导航中的"池"。
- 点击"新建仓位"或"添加流动性"。

### 第五步：选择交易对和费率等级
- 选择你的代币对（例如 ETH + USDC）。
- 选择费率等级：0.05%（稳定对）、0.3%（大多数对）或 1%（特殊对）。

### 第六步：设置价格范围（Uniswap v3）
- Uniswap v3 使用**集中流动性**——你指定流动性活跃的价格范围。
- 范围越宽 = 越不容易"超出范围"的风险，但资本效率较低。
- 范围越窄 = 费用 APY 越高，但需要更主动的管理。

### 第七步：存入并确认
- 输入存款金额。
- 查看预估的 APY 和费用。
- 点击"添加"并在 TokenPocket 中确认交易。

## 理解无常损失

**无常损失**发生在存入后你存入的代币价格比率发生变化时。与简单持有代币相比，分歧越大，损失越大。

**示例：**
- 你以 50/50 存入 1 ETH（$2,000）+ 2,000 USDC。
- ETH 价格上涨至 $4,000。
- 由于套利，池子重新平衡。你现在有约 0.707 ETH + 约 2,828 USDC = $5,656。
- 如果你只是持有：1 ETH（$4,000）+ 2,000 USDC = $6,000。
- 无常损失：约 $344（5.7%）。

这种损失是"无常"的，因为如果价格回到原始比率，它就会消失。但当你提款时，它就变成永久性的了。

## 最大化收益的技巧

1. **选择稳定对**（USDC/USDT）以最小化无常损失。
2. **在高交易量时期**（牛市）提供流动性以最大化费用收入。
3. **定期复利你的奖励**，将赚取的费用再投资。
4. **使用 TokenPocket 的 DeFi 仪表盘**实时跟踪你的 LP 仓位和 APY。`,
  },
  {
    id: "how-to-create-crypto-wallet",
    title: "How to Create a Crypto Wallet: Step-by-Step Guide",
    titleZh: "如何创建加密货币钱包：分步指南",
    excerpt: "Creating a crypto wallet is easy with TokenPocket. This guide walks you through the entire setup process from download to your first transaction.",
    excerptZh: "使用 TokenPocket 创建加密货币钱包非常简单。本指南带您从下载到完成第一笔交易的全过程。",
    category: "guide",
    date: "February 28, 2026",
    dateZh: "2026年2月28日",
    image: "/images/blog/how-to-create-crypto-wallet.png",
    content: `## Why You Need a Crypto Wallet

A crypto wallet doesn't actually "store" your cryptocurrency — your crypto lives on the blockchain. What your wallet stores are the **private keys** that prove ownership and allow you to authorize transactions. Without a wallet, you can't access, send, or receive cryptocurrency.

TokenPocket is a **non-custodial wallet**, meaning only you hold your private keys. No company — not even TokenPocket — can access your funds.

## Before You Start

- **Download TokenPocket only from official sources**: https://tokenpocket.pro or the App Store / Google Play.
- **Prepare a secure storage method** for your mnemonic phrase: paper, metal plate, or a password manager (never a screenshot or cloud storage).
- **Set up device security**: Enable biometric authentication and a strong screen lock.

## Step-by-Step: Creating Your First Wallet

### Step 1: Download and Open TokenPocket
- Android: Download APK from tokenpocket.pro or find it on Google Play.
- iOS: Download from the App Store.
- Open the app and tap **"Create Wallet."**

### Step 2: Select a Blockchain
Choose which blockchain you want to create a wallet for. Popular choices:
- **Ethereum (ETH)** — Most DeFi apps, NFTs, and tokens.
- **BNB Smart Chain (BSC)** — Low-fee alternative, popular DApps.
- **Bitcoin (BTC)** — Store of value, original cryptocurrency.
- **Solana (SOL)** — Fast and cheap transactions.

You can always add more chains later.

### Step 3: Set a Wallet Password
Create a strong password (6+ characters, mix of letters and numbers). This password encrypts your wallet on your device — you'll need it to confirm transactions.

### Step 4: Back Up Your Mnemonic Phrase ⚠️ CRITICAL
TokenPocket will display a **12-word mnemonic phrase** (seed phrase). This is the master key to your wallet.

**Do this immediately:**
1. Write down all 12 words in order on paper.
2. Double-check each word for spelling.
3. Store the paper in a secure physical location (safe, lockbox).
4. Never photograph it or store it digitally.

Confirm your backup by entering the words in order when prompted.

### Step 5: Your Wallet is Ready
You'll see your wallet dashboard with:
- Your wallet address (starts with 0x for Ethereum-compatible chains).
- Your balance (0 for a new wallet).
- Options to Receive, Send, Buy, and Swap.

## Receiving Your First Crypto

1. Tap **"Receive"** to see your wallet address and QR code.
2. Share your address with the sender — it's safe to share your public address.
3. Wait for the transaction to confirm on the blockchain (usually 10–60 seconds).

## Sending Crypto

1. Tap **"Send."**
2. Enter the recipient's address (or scan their QR code).
3. Enter the amount.
4. Review the gas fee and confirm.
5. Enter your wallet password to sign the transaction.

## Security Best Practices

- ✅ Never share your mnemonic phrase or private key with anyone.
- ✅ Always verify the recipient address before sending.
- ✅ Keep your app updated.
- ✅ Use TokenPocket's built-in security scanner for DApps.
- ❌ Never click links to "recover" or "verify" your wallet.
- ❌ Never enter your seed phrase into any website or app except for wallet recovery.`,
    contentZh: `## 为什么需要加密货币钱包

加密货币钱包实际上并不"存储"你的加密货币——你的加密货币存在于区块链上。你的钱包存储的是**私钥**，证明所有权并允许你授权交易。没有钱包，你就无法访问、发送或接收加密货币。

TokenPocket 是一个**非托管钱包**，意味着只有你持有私钥。没有任何公司——包括 TokenPocket——能够访问你的资金。

## 开始前的准备

- **只从官方渠道下载 TokenPocket**：https://tokenpocket.pro 或 App Store / Google Play。
- **为助记词准备安全的存储方式**：纸张、金属板或密码管理器（切勿截图或云存储）。
- **设置设备安全**：启用生物识别认证和强屏幕锁。

## 分步操作：创建你的第一个钱包

### 第一步：下载并打开 TokenPocket
- Android：从 tokenpocket.pro 下载 APK 或在 Google Play 上找到它。
- iOS：从 App Store 下载。
- 打开应用并点击**"创建钱包。"**

### 第二步：选择区块链
选择你想创建钱包的区块链。热门选择：
- **以太坊（ETH）** — 大多数 DeFi 应用、NFT 和代币。
- **BNB 智能链（BSC）** — 低费用替代，流行 DApp。
- **比特币（BTC）** — 价值存储，原始加密货币。
- **Solana（SOL）** — 快速且便宜的交易。

之后你可以随时添加更多链。

### 第三步：设置钱包密码
创建强密码（6个以上字符，字母和数字混合）。此密码加密设备上的钱包——你在确认交易时需要它。

### 第四步：备份助记词 ⚠️ 关键步骤
TokenPocket 将显示一个**12个单词的助记词**（种子短语）。这是你钱包的主密钥。

**立即执行：**
1. 按顺序将所有12个单词写在纸上。
2. 仔细检查每个单词的拼写。
3. 将纸张存放在安全的物理位置（保险箱、锁箱）。
4. 切勿拍照或以数字形式存储。

在提示时按顺序输入单词以确认备份。

### 第五步：你的钱包已准备好
你将看到钱包仪表板，包含：
- 你的钱包地址（以太坊兼容链以 0x 开头）。
- 余额（新钱包为 0）。
- 接收、发送、购买和交换选项。

## 接收你的第一笔加密货币

1. 点击**"接收"**查看你的钱包地址和二维码。
2. 与发送方分享你的地址——分享公开地址是安全的。
3. 等待交易在区块链上确认（通常 10-60 秒）。

## 发送加密货币

1. 点击**"发送。"**
2. 输入接收方地址（或扫描其二维码）。
3. 输入金额。
4. 查看 Gas 费用并确认。
5. 输入钱包密码签署交易。

## 安全最佳实践

- ✅ 永远不要与任何人分享助记词或私钥。
- ✅ 发送前始终验证接收方地址。
- ✅ 保持应用更新。
- ✅ 使用 TokenPocket 内置安全扫描器检查 DApp。
- ❌ 切勿点击"恢复"或"验证"钱包的链接。
- ❌ 除钱包恢复外，切勿将种子短语输入任何网站或应用。`,
  },
];

export const CAT_COLORS: Record<string, string> = {
  security: "bg-red-100 text-red-600 dark:bg-red-950/30 dark:text-red-400",
  announcement: "bg-blue-100 text-[#2980FE] dark:bg-blue-950/30",
  basic: "bg-green-100 text-green-600 dark:bg-green-950/30 dark:text-green-400",
  guide: "bg-purple-100 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400",
  dapps: "bg-orange-100 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400",
  defi: "bg-teal-100 text-teal-600 dark:bg-teal-950/30 dark:text-teal-400",
  swap: "bg-pink-100 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400",
};
