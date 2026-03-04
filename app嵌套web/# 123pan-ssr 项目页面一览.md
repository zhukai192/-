# 123pan-ssr 项目页面一览

基于 `src/config/router.ts` 整理，共 **35 个路由**，对应约 **32 个页面组件**（部分路径复用同一组件）。

---

## 一、登录与注册

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/centerlogin` | UserCenterLogin | 用户中心登录 |
| `/afterRegister` | AfterRegister | 注册成功 |

*注：`/Login`（Login）已在路由中注释。*

---

## 二、会员相关

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/MemberIntroduction` | MemberIntroduction | 会员介绍 |
| `/SvipIntroduction` | SvipIntroduction | 会员中心（SVIP 介绍） |
| `/member` | MemberPage | 会员中心 |
| `/vipCenter` | MemberCenter | 会员中心 |
| `/publicityMember` | MemberPublicity | 会员宣传 |
| `/rightsImg` | MemberPublicity/RightsImg | 权益图 |
| `/equityContrast` | EquityContrast | 权益对比 |
| `/redeemVip` | VipExchange | 会员兑换 |
| `/convertVIP` | PullNewRebate/PageConvertVIP | 兑换 VIP |

---

## 三、推广分佣（CPS）

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/cps` | referralRebate | 推广分佣 |
| `/afterCps` | DrawNewRebate | 我的收益 |
| `/appsBind` | AppBind | 推广任务报名 |

---

## 四、CDN / 直链

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/cdn` | CdnPage | CDN 页 |
| `/link` | CdnPage | CDN 直链（同组件） |
| `/directLinkCdn` | CdnPage/CdnLinkPage | CDN 直链（直链子页） |

---

## 五、开放平台与文档

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/developer` | OpenPlatform | 开放平台 |
| `/developerDocument` | DeveloperDocument | 开发者文档 |

---

## 六、发票与购买记录

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/invoice` | Invoice | 查看发票 |
| `/setInvoiceInfo` | InvoiceInfo | 发票（发票信息设置） |
| `/exchangeInvoice` | InvoiceExchange | 申请换开 |
| `/billTitleList` | InvoiceTitle | 抬头管理 |
| `/modifyBillTitle` | InvoiceTitleEdit | 新增抬头 |
| `/purchaseRecord` | PurchaseRecord | 购买记录（发票） |

---

## 七、协议与授权

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/auth` | ThirdPartyAuthorization | 第三方授权 |
| `/licensingAgreement` | LicensingAgreement | 用户授权协议 |
| `/promotionAgreement` | PromotionAgreement | 123云盘推广合作协议 |

---

## 八、其他功能页

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/aliPayRefund` | AliPayRefund | 客服入口 |
| `/pcAdvertising` | PcAdvertising | PC 广告 |
| `/aboutImgHosting` | ImgHostingAbout | 图床 |
| `/pointExchange` | Computing | 积分商城 |
| `/onlineService` | OnlineService | 在线客服 |
| `/miniProgramDownload` | MiniProgramDownload | 小程序下载 |
| `/springActivities` | SpringActivities | 新春囤货，越囤越省 |

---

## 路由配置位置

- 路由定义：`src/config/router.ts`
- 在 Umi 中的引用：`.umirc.ts` / `default.umi.config.ts` 中通过 `import { routes } from './src/config/router'` 使用。