(() => {
  "use strict";

  const english = Object.fromEntries(
    [...document.querySelectorAll("[data-text]")].map(element => [element.dataset.text, element.textContent])
  );
  const copy = {
    en: { ...english, language: "Language", title: "Yangyi Guo 郭阳溢 (Gabric) | Robotics Resume", description: "Yangyi Guo (郭阳溢), also written as Guo Yangyi or guoyangyi and also known as Gabric. Robotics resume covering robot motion control, teleoperation, humanoid deployment and egocentric data capture." },
    zh: {
      title: "郭阳溢 Yangyi Guo (Gabric) | 机器人简历",
      description: "郭阳溢（Yangyi Guo），也写作 Guo Yangyi 或 guoyangyi，也使用 Gabric 这个名字。研究与工程经历涵盖机械臂运动控制、遥操作、人形机器人部署与第一视角数据采集。",
      skip: "跳到正文", back: "返回作品集", language: "语言", print: "打印",
      eyebrow: "研究与工程经历", name: "郭阳溢", location: "宁波 · 新加坡", portfolio: "项目作品集", about: "关于郭阳溢 · Yangyi Guo",
      focus: "机器人运动控制、遥操作与人形机器人部署",
      summary: "新加坡国立大学硕士在读，具备机械工程与数据科学背景。搭建遥操作系统、训练人形机器人策略，关注真机实验、故障诊断与系统改进。",
      availability: "可全职实习：2027.05–08；Capstone：2027.08–2028.01。",
      education: "教育经历", university: "新加坡国立大学", degree: "预计 2028.02 毕业",
      nusDegree: "Smart Industries & Digital Transformation 硕士 · Robotics & Automation 方向",
      cauUniversity: "中国农业大学", cauDate: "2026.07", cauDegree: "第二学士学位 · 数据科学与大数据技术",
      ncistUniversity: "华北科技学院", ncistDate: "2024.06", ncistDegree: "工学学士 · 机械设计制造及其自动化",
      experience: "研究与工程经历", egoDate: "2026.08–11",
      eitTitle: "宁波东方理工大学 · 科研实习（朱文韬老师课题组）", eitDate: "2026.11–至今",
      eitCopy: "在朱文韬老师课题组进行科研实习，论文准备中，具体内容将在公开后补充。", egoTitle: "NUS LV Robotics Lab · OmniEgo 系统集成",
      egoCopy: "主导 OmniEgo 可穿戴第一视角多模态采集系统的系统集成（头部与腕部 RGB-D、Vive Tracker、Quest 3S、数据手套、sEMG、16 麦克风阵列、压力与形变传感）。负责设备接入，并参与 V1.2 架构：主机统一时间基准与同步事件校验、分段容错录制，以及面向 4 小时以上采集的分路电池供电。",
      humanoidTitle: "清华 AIR 与 RoboParty Lab · 算法工程师", humanoidDate: "2026.05–09",
      humanoidCopy: "将 VR/SMPL 示范映射为 G1 表征，微调 NVIDIA GR00T，参与 SONIC 集成，支持团队的导航与预抓取演示。采集约 300 条原始数据，将多频率数据同步到 50 Hz 训练时间线。",
      humanoidValidation: "将 MimicLite 适配至 31 自由度 A3U（A3Ultra），训练 PPO 跟踪策略，完成 sim2sim 评估与 Orin 推理验证。协作减少受保护真机测试中的抖动，将响应延迟定位至时钟未对齐并修正时序，后续测试显示正常响应时序。",
      armsTitle: "中科慧灵 CASBOT · 机器人算法实习生", armsContext: "2025.12–2026.05",
      armsCopy: "搭建 125 Hz FAIRINO FR3 主从遥操作系统，结合滤波、在线五次插值与前瞻补偿，在受控对比中将关节跟踪 RMSE 从 5.95° 降至 1.30°；开发回放与调参工具。",
      sdkCopy: "独立开发可复用的样条运动 SDK（示教回放），集成样条规划与约 4 ms 间隔的 ServoCart 指令流，已用于莆田 PUMA 鞋厂产线；通过执行日志诊断并处理 IK 跳变、姿态不连续与队列拥塞。",
      forceCopy: "协助同事完成 2 自由度主从平台上的重力补偿与接触力矩反馈实验，并在真机上调试操作者感受到的接触阻力。",
      projects: "项目经历", rp0Title: "DDC 2026 · RoboParty 创造营 · 萝博头原型机 RPO", rp0Context: "2026.12",
      rp0Copy: "与全队一起在 36 小时内从零件组装开源人形机器人 RPO。我负责动作跟踪策略（奶龙捧腹大笑）的训练与真机部署。", visionTitle: "中国铁塔 · 无人机亚洲象检测", visionContext: "2025.05–12",
      visionCopy: "通过难例迭代、数据增强与 YOLOv11/SimAM 训练调整，将误报降低 85%，完成边缘部署与试点验证。",
      undergraduateTitle: "自主搬运机器人", undergraduateContext: "优秀毕业设计 · 2024",
      undergraduateCopy: "集成 STM32、树莓派与 OpenCV，实现二维码/颜色识别、目标定位、抓取、放置与自主返回。",
      complianceTitle: "FAIRINO 阻抗与导纳实验", complianceStatus: "真机实验",
      complianceCopy: "开发可配置实验执行工具，加入参数检查与退出处理，并在真机上运行阻抗和导纳实验。",
      award: "机器人与算法竞赛一等奖 · 2025",
      skills: "技能与工具", controlSkillTitle: "控制与学习",
      controlSkillCopy: "轨迹规划与伺服控制、主从遥操作、重力补偿、PPO 动作跟踪、人体动作重定向与机器人测试自动化。",
      dataSkillTitle: "工具与系统",
      footer: "郭阳溢 · 研究与工程经历", contact: "联系",
    },
  };

  function initialLanguage() {
    const query = new URLSearchParams(location.search).get("lang");
    if (query === "en" || query === "zh") return query;
    try {
      const stored = localStorage.getItem("portfolio-language");
      if (stored === "en" || stored === "zh") return stored;
    } catch {}
    return "en";
  }

  function setLanguage(language) {
    const text = copy[language];
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.language = language;
    document.title = text.title;
    document.querySelector('meta[name="description"]').content = text.description;
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", text.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", text.description);
    document.querySelectorAll("[data-text]").forEach(element => { element.textContent = text[element.dataset.text]; });
    document.querySelectorAll("[data-label]").forEach(element => { element.setAttribute("aria-label", text[element.dataset.label]); });
    document.querySelectorAll("[data-title]").forEach(element => { element.title = text[element.dataset.title]; });
    document.querySelectorAll("[data-language-choice]").forEach(button => { button.setAttribute("aria-pressed", String(button.dataset.languageChoice === language)); });
    document.querySelectorAll("[data-portfolio-link]").forEach(link => { link.href = `index.html?lang=${language}`; });
    document.querySelectorAll("[data-project]").forEach(link => { link.href = `index.html?lang=${language}#project/${link.dataset.project}`; });
    document.querySelector("[data-contact-link]").href = `index.html?lang=${language}#contact`;
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
    try { localStorage.setItem("portfolio-language", language); } catch {}
  }

  document.querySelectorAll("[data-language-choice]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.languageChoice));
  });
  document.getElementById("print-resume").addEventListener("click", () => window.print());
  setLanguage(initialLanguage());
})();
