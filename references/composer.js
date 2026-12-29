"use strict";

// 文件卡片：优先保留编辑器设置的形状；文件名宽度适应窗口，手动配置作为上限。
function fileCard(card, viewport) {
  const limit = card.chip?.labelMaxWidth ?? 180;
  const available = Math.round(viewport.widthDp * 0.38 / Math.max(1, viewport.fontScale));
  return {
    ...card,
    shape: card.shape ?? { type: "cut", radius: 6 },
    chip: {
      ...card.chip,
      labelMaxWidth: Math.max(48, Math.min(limit, available))
    }
  };
}

module.exports = {
  apiVersion: 1,
  render(context) {
    const base = context.appearance;
    const surfaces = { ...base.surfaces };
    const file = "composer.attachment.chip";
    surfaces[file] = fileCard(surfaces[file] ?? {}, context.viewport);

    // 两个按钮分别判断。未绑定素材时，不创建独立容器，也不改变原有反馈。
    for (const id of ["composer.attachment", "composer.settings"]) {
      if (!base.icons?.[id]) continue;
      const button = surfaces[id] ?? surfaces.iconButton ?? {};
      const effect = button.menuIndicator ?? {};
      surfaces[id] = {
        ...button,
        menuIndicator: {
          ...effect,
          // 对有方向的图标，默认不旋转、不画光圈；已配置的值（包括 0）优先。
          rotationDegrees: effect.rotationDegrees ?? 0,
          ring: effect.ring ?? { width: 0 }
        }
      };
    }
    return { ...base, surfaces };
  }
};
