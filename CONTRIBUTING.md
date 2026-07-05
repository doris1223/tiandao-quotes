# 贡献语录

欢迎 contributed 天道经典语录！

## 如何添加语录

### 第一步：Fork 仓库
1. 点击页面右上角的 **Fork** 按钮
2. 将仓库 Fork 到你自己的 GitHub 账号下

### 第二步：克隆到本地
```bash
git clone https://github.com/你的用户名/tiandao-quotes.git
cd tiandao-quotes
```

### 第三步：添加语录
编辑 `quotes.js` 文件，在对应分类下添加新语录：

```javascript
{
    id: 103,  // 注意：ID 不能重复
    category: "life",  // 分类：culture/business/philosophy/love/life
    categoryLabel: "人生",  // 分类标签
    text: "你要添加的语录内容",
    source: "第X集",  // 出处
    scene: "场景描述（可选）"
}
```

### 分类说明
- `culture` - 文化属性
- `business` - 商道
- `philosophy` - 哲思
- `love` - 情缘
- `life` - 人生

### 第四步：提交 PR
```bash
git add .
git commit -m "添加语录：xxxxx"
git push origin main
```

然后到 GitHub 页面，点击 **New Pull Request** 提交 PR。

## 注意事项
1. 语录必须是《天道》电视剧中的真实台词
2. ID 不能与已有语录重复
3. 请确保分类正确
4. 每条语录一行，保持格式统一

## 问题反馈
如有问题，请在 Issues 中提出。
