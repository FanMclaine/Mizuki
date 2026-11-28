import type { AnnouncementConfig } from "../types/config";

// 公告栏配置
export const announcementConfig: AnnouncementConfig = {
  title: "Touhou Achievement", // 公告标题，填空使用i18n字符串Key.announcement
  content:
    "I almost beat Nue Houjuu on Touhou Danmaku Kagura --- No larp, but quite ironic that im playing a fan made game.", // 公告内容
  closable: true, // 允许用户关闭公告
  link: {
    enable: true, // 启用链接
    text: "Learn More", // 链接文本
    url: "/about/", // 链接 URL
    external: false, // 内部链接
  },
};
