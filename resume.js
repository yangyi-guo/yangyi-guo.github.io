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
      focus: "机器人运动控制、遥操作、人形机器人部署与多模态数据采集",
      summary: "新加坡国立大学硕士在读，具备机械工程与数据科学背景，现于宁波东方理工大学科研实习。搭建过遥操作系统，训练过人形机器人策略，并负责可穿戴采集系统的集成，关注真机实验、故障诊断与系统改进。",
      availability: "可全职实习：2027.05–08；Capstone：2027.08–2028.01。",
      education: "教育经历", university: "新加坡国立大学", degree: "2026.08–2028.02（预计）",
      nusDegree: "Smart Industries & Digital Transformation 硕士 · Robotics & Automation 方向",
      cauUniversity: "中国农业大学", cauDate: "2024.09–2026.07", cauDegree: "第二学士学位 · 数据科学与大数据技术",
      ncistUniversity: "华北科技学院", ncistDate: "2020.09–2024.06", ncistDegree: "工学学士 · 机械设计制造及其自动化",
      experience: "研究与工程经历", egoDate: "2026.08–11",
      eitTitle: "宁波东方理工大学 · 科研实习（朱文韬老师课题组）", eitDate: "2026.11–至今",
      eitCopy: "在朱文韬老师课题组研究 Robot Use Agent（RUA）：由大模型智能体驱动机器人完成操作任务。负责 8 项仿真操作任务的批量评测（每项重复 10 次），对比多种 agent harness 架构的成功率、Token 消耗与耗时。", egoTitle: "NUS LV Robotics Lab（颜水成教授）· OmniEgo 系统集成",
      egoCopy: "负责 OmniEgo 可穿戴第一视角多模态采集系统的系统集成，设备包括头部与腕部 RGB-D、Vive Tracker、Quest 3S、数据手套、sEMG、16 麦克风阵列、掌心压力与霍尔触觉。负责设备接入与硬件架构设计：主机统一时间基准与同步事件校验、断线续录与分段写盘，以及面向 4 小时连续采集的分路供电。",
      humanoidTitle: "清华 AIR 与 RoboParty Lab（赵昊老师指导）· 算法工程师", humanoidDate: "2026.05–09",
      humanoidCopy: "EgoHumanoid：将 VR/SMPL 示范映射为 G1 表征，运行 NVIDIA GR00T 微调流程并将所得模型部署至机器人，参与 SONIC 集成，支持团队的导航与预抓取演示。采集约 300 条原始数据，统一重采样至 50 Hz 训练时间线，并在 MuJoCo 中以 G1 与 Fourier 五指手模型回放校验。",
      humanoidValidation: "MimicLite：复现开源 G1 部署链路（sim2sim、Orin 端侧推理与 ZMQ bridge），并迁移至 31 自由度 A3U（A3Ultra），训练 PPO 动作跟踪策略。协作减少受保护真机测试中的抖动，将响应延迟定位至时钟未对齐并修正时序，后续测试显示响应时序正常。",
      armsTitle: "中科慧灵 CASBOT · 机器人算法实习生", armsContext: "2025.12–2026.05",
      armsCopy: "搭建 125 Hz FAIRINO FR3 主从遥操作系统，结合滤波、在线五次插值与前瞻补偿，在受控对比中将关节跟踪 RMSE 从 5.95° 降至 1.30°；开发回放与调参工具。",
      sdkCopy: "独立开发可复用的样条运动 SDK（示教回放）：位置采用五次多项式插值，姿态采用 Rodrigues 插值，转角以 Fillet / Zone 过渡，按约 4 ms 周期下发 ServoCart 目标点，已用于莆田 PUMA 鞋厂产线。通过执行日志诊断并处理 IK 跳变、姿态不连续与队列拥塞。",
      forceCopy: "协助同事完成 2 自由度主从平台上的重力补偿与接触力矩反馈实验，包括在真机上调试操作者感受到的接触阻力。",
      projects: "项目经历", rp0Title: "DDC 2026 萝博派对创造营 · 人形机器人 RPO", rp0Context: "2026.12",
      rp0Copy: "与团队在 36 小时内从零件组装 RoboParty 开源人形机器人 RPO，完成 23 个电机的编号与接线、IMU 与主控配置及零位标定。本人负责动作跟踪策略（奶龙捧腹大笑）的训练，经 MuJoCo 验证后部署至真机。", visionTitle: "中国铁塔 · 无人机亚洲象检测", visionContext: "2025.05–12",
      visionCopy: "负责数据处理、YOLOv11 训练与优化以及边缘端部署。通过难例迭代、数据增强与 SimAM 注意力模块调整，将误报降低 85%，并在真实视频流与现场试点中完成验证。",
      undergraduateTitle: "本科毕业设计 · 自主搬运机器人", undergraduateContext: "2023–2024",
      undergraduateCopy: "整机自主研发，标准件外购。完成机械结构设计，将 STM32 运动控制与树莓派上的 OpenCV 视觉集成为一套系统，实现二维码与颜色识别、目标定位、抓取、搬运、放置与自主返回。",
      complianceCopy: "搭建 FAIRINO 阻抗与导纳实验的可配置运行入口，加入参数检查与退出处理，并在真机上完成实验。",
      courseTitle: "NUS EE5062 Autonomous Systems 课程项目 · KUKA 机械臂与 Sharpa 灵巧手触觉抓取", courseContext: "2026.10 · 四人小组，项目负责人",
      courseCopy: "在 MuJoCo 中完成触觉抓取、搬运与放置；在复用的 YCB 罐子场景中，单个种子的放置 XY 误差为 4.16 mm。代码公开在 GitHub。",
      drawryTitle: "小绘书 · AI 亲子故事产品", drawryContext: "2025–2026",
      drawryCopy: "在产品团队中负责功能细化与交互逻辑，参与原型设计与演示。该产品将儿童画作转化为可供亲子共读的故事。",
      awards: "荣誉", awardYouth: "中国农业大学烟台研究院五四青年标兵", awardPrize: "机器人与算法竞赛一等奖", awardThesis: "华北科技学院优秀毕业设计",
      skills: "技能与工具", controlSkillTitle: "控制与学习",
      controlSkillCopy: "轨迹规划与伺服控制、主从遥操作、重力补偿、PPO 动作跟踪、人体动作重定向与机器人测试自动化。",
      captureSkillTitle: "多模态数据", captureSkillCopy: "设备接入与标定、时间戳对齐、重采样、HDF5 数据整理与同步回放。",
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
