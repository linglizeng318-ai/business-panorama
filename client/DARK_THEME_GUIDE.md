# 深色主题配色指南

本文档说明了重庆城市运营业务全景系统的统一深色主题配色方案。

## 📋 目录

- [主题特点](#主题特点)
- [配色系统](#配色系统)
- [使用方法](#使用方法)
- [组件样式](#组件样式)
- [查看示例](#查看示例)

---

## 🎨 主题特点

### 设计理念
- **统一深色背景**：深蓝紫色系（#1a1a2e）营造专业、现代的视觉氛围
- **玻璃态效果**：半透明的卡片和容器，配合背景模糊效果
- **精致交互**：流畅的过渡动画和悬停效果
- **清晰层次**：通过颜色、阴影和边框建立视觉层次

### 核心优势
1. **视觉统一**：左侧导航和右侧内容区使用一致的深色主题
2. **适配深色**：所有UI元素针对深色背景进行优化
3. **易于维护**：使用CSS变量统一管理配色
4. **响应式设计**：在不同设备上保持良好视觉效果

---

## 🎯 配色系统

### 1. 背景色

```css
--theme-bg-primary: #1a1a2e;         /* 主背景色 */
--theme-bg-secondary: #16213e;       /* 次要背景 */
--theme-bg-tertiary: #0f1419;        /* 第三层背景 */
```

### 2. 玻璃态效果

```css
--glass-bg-light: rgba(255, 255, 255, 0.05);    /* 轻度透明 */
--glass-bg-medium: rgba(255, 255, 255, 0.08);   /* 中度透明 */
--glass-bg-heavy: rgba(255, 255, 255, 0.12);    /* 重度透明 */
--glass-border: rgba(255, 255, 255, 0.1);       /* 边框色 */
```

### 3. 业务阶段配色

| 阶段 | 主色 | 背景色 | 边框色 | 用途 |
|------|------|--------|--------|------|
| 前策咨询 | `#4f7cff` | `rgba(79, 124, 255, 0.15)` | `rgba(79, 124, 255, 0.3)` | 蓝色 - 代表专业、信任 |
| 管理咨询 | `#9d5cff` | `rgba(157, 92, 255, 0.15)` | `rgba(157, 92, 255, 0.3)` | 紫色 - 代表智慧、创新 |
| 招商执行 | `#ff8c42` | `rgba(255, 140, 66, 0.15)` | `rgba(255, 140, 66, 0.3)` | 橙色 - 代表活力、执行 |
| 委托运营 | `#ff5c7c` | `rgba(255, 92, 124, 0.15)` | `rgba(255, 92, 124, 0.3)` | 红色 - 代表热情、成果 |

### 4. 文字颜色

```css
--text-primary: #ffffff;                  /* 主要文字 - 白色 */
--text-secondary: rgba(255, 255, 255, 0.7);  /* 次要文字 - 70%白色 */
--text-tertiary: rgba(255, 255, 255, 0.5);   /* 第三级文字 - 50%白色 */
--text-muted: rgba(255, 255, 255, 0.4);      /* 弱化文字 - 40%白色 */
```

### 5. 导航按钮状态

| 状态 | 背景色 | 文字颜色 | 边框色 |
|------|--------|----------|--------|
| 默认 | `transparent` | `rgba(255,255,255,0.75)` | `rgba(255,255,255,0.05)` |
| 悬停 | `rgba(255,255,255,0.1)` | `rgba(255,255,255,0.9)` | `rgba(255,255,255,0.15)` |
| 激活 | `#4f46e5` | `#ffffff` | `rgba(79,70,229,0.5)` |

---

## 💻 使用方法

### 1. 引入样式文件

在需要使用深色主题的组件中引入CSS文件：

```jsx
import '../styles/unifiedDarkTheme.css'
```

### 2. 导航按钮

#### 默认状态按钮
```jsx
<button className="nav-btn">
  默认状态
</button>
```

#### 激活状态按钮
```jsx
<button className="nav-btn active">
  激活状态
</button>
```

#### 带NEW徽章的按钮
```jsx
<button className="nav-btn active">
  投资分析 <span className="badge-new">NEW</span>
</button>
```

### 3. 统计卡片

```jsx
<div className="stat-card-dark stat-blue">
  <div className="stat-icon-wrapper-dark" style={{
    background: 'linear-gradient(135deg, #4f7cff 0%, #3b5ce5 100%)'
  }}>
    <CheckCircleOutlined style={{ fontSize: '32px', color: 'white' }} />
  </div>
  <div>
    <Text className="dark-theme-text-secondary">知识库</Text>
    <div style={{ fontSize: '32px', fontWeight: '700', color: '#4f7cff' }}>
      126 <span style={{ fontSize: '18px' }}>篇</span>
    </div>
  </div>
</div>
```

**可用的颜色类**：
- `stat-blue` - 蓝色主题
- `stat-purple` - 紫色主题
- `stat-orange` - 橙色主题
- `stat-green` - 绿色主题

### 4. 快速入口卡片

```jsx
<div className="quick-card-dark">
  <div style={{ position: 'relative', zIndex: 1 }}>
    {/* 图标 */}
    <div style={{
      padding: '12px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #4f7cff 0%, #3b5ce5 100%)',
      display: 'inline-flex'
    }}>
      <CheckCircleOutlined style={{ fontSize: '24px', color: 'white' }} />
    </div>

    {/* 标题 */}
    <Title level={5} className="dark-theme-text-primary">
      卡片标题
    </Title>

    {/* 描述 */}
    <Paragraph className="dark-theme-text-secondary">
      卡片描述文字
    </Paragraph>

    {/* 标签 */}
    <Tag className="stage-tag-planning">前策</Tag>
  </div>
</div>
```

### 5. 业务阶段标签

```jsx
{/* 前策咨询 - 蓝色 */}
<Tag className="stage-tag-planning">前策咨询</Tag>

{/* 管理咨询 - 紫色 */}
<Tag className="stage-tag-consulting">管理咨询</Tag>

{/* 招商执行 - 橙色 */}
<Tag className="stage-tag-investment">招商执行</Tag>

{/* 委托运营 - 红色 */}
<Tag className="stage-tag-operation">委托运营</Tag>
```

### 6. 玻璃态卡片

```jsx
{/* 基础玻璃态卡片 */}
<div className="glass-card-dark">
  内容...
</div>

{/* 深色卡片（通用） */}
<div className="dark-card">
  内容...
</div>
```

### 7. 按钮样式

```jsx
{/* 主要按钮 */}
<button className="btn-primary-dark">
  主要按钮
</button>

{/* 次要按钮 */}
<button className="btn-secondary-dark">
  次要按钮
</button>
```

### 8. 文字颜色类

```jsx
{/* 主要文字 - 白色 */}
<Text className="dark-theme-text-primary">主要文字</Text>

{/* 次要文字 - 70%白色 */}
<Text className="dark-theme-text-secondary">次要文字</Text>

{/* 第三级文字 - 50%白色 */}
<Text className="dark-theme-text-tertiary">第三级文字</Text>
```

---

## 🎭 组件样式

### Hero区域

```jsx
<div className="hero-dark">
  <div className="hero-background"></div>
  <div className="hero-content">
    <Title level={3} className="dark-theme-text-primary" style={{
      background: 'linear-gradient(135deg, #4f7cff 0%, #9d5cff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    }}>
      页面标题
    </Title>
    <Paragraph className="dark-theme-text-secondary">
      描述文字
    </Paragraph>
  </div>
</div>
```

### 搜索框

```jsx
<input
  type="search"
  className="search-input-dark"
  placeholder="搜索..."
/>
```

### Ant Design 组件深色主题

```jsx
{/* 深色Card */}
<Card className="dark-theme">
  卡片内容
</Card>

{/* 深色Modal */}
<Modal className="dark-theme">
  弹窗内容
</Modal>

{/* 深色Typography */}
<Typography className="dark-theme">
  文字内容
</Typography>
```

---

## 🎬 查看示例

### 方式1：访问示例页面

在浏览器中访问：
```
http://localhost:5173/dark-theme-showcase
```

这个页面展示了所有深色主题组件的完整示例。

### 方式2：查看首页优化效果

访问首页即可看到应用了深色主题的实际效果：
```
http://localhost:5173/
```

---

## 📱 响应式设计

深色主题已针对不同屏幕尺寸进行优化：

- **桌面端（>1024px）**：完整的视觉效果和动画
- **平板端（768px-1024px）**：适度简化的padding和图标尺寸
- **移动端（<768px）**：优化的触控目标和简化的动画

---

## ♿ 可访问性

### 减少动画

系统尊重用户的动画偏好设置：

```css
@media (prefers-reduced-motion: reduce) {
  /* 自动禁用或减少动画效果 */
}
```

### 颜色对比度

所有文字颜色都经过优化，确保在深色背景上有足够的对比度：
- 主要文字：白色（#ffffff）
- 次要文字：70%透明度白色
- 第三级文字：50%透明度白色

---

## 🛠️ 自定义配色

如需调整配色，可以在 `unifiedDarkTheme.css` 文件的 `:root` 部分修改CSS变量：

```css
:root {
  /* 修改背景色 */
  --theme-bg-primary: #1a1a2e;  /* 改为你想要的颜色 */

  /* 修改业务阶段色 */
  --stage-planning: #4f7cff;    /* 改为你想要的颜色 */

  /* 其他变量... */
}
```

---

## 📝 最佳实践

1. **统一使用CSS变量**：尽量使用预定义的CSS变量而非硬编码颜色值
2. **保持层级关系**：使用不同的玻璃态透明度来表现视觉层次
3. **合理使用动画**：只在关键交互点添加动画，避免过度
4. **测试对比度**：确保文字在各种背景下都有足够的可读性
5. **响应式优先**：始终考虑移动端的显示效果

---

## 🎯 总结

这套深色主题配色系统提供了：

✅ 统一的深蓝紫色背景
✅ 专业的玻璃态效果
✅ 清晰的业务阶段配色
✅ 流畅的交互动画
✅ 完整的组件库
✅ 响应式设计支持
✅ 可访问性优化

通过使用这套系统，可以快速构建视觉统一、交互流畅的深色主题界面。

---

**文档版本**：v1.0
**最后更新**：2026-01-29
**维护者**：重庆城市运营业务全景系统开发团队
