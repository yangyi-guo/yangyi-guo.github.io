(() => {
  const shared = {
    previews: {
      egocentric: { type: "video", src: "assets/media/omniego-twin-sim-preview.mp4", poster: "assets/media/omniego-twin-sim-poster.jpg", alt: { zh: "OmniEgo 可穿戴采集系统的 MuJoCo 数字孪生", en: "MuJoCo digital twin of the OmniEgo rig" }, kicker: "WEARABLE CAPTURE · NUS", title: "OmniEgo", caption: "MuJoCo digital twin · six sensing layers" },

      humanoid: { type: "video", src: "assets/media/egohumanoid-g1-fourier.mp4", poster: "assets/media/egohumanoid-g1-fourier-poster.jpg", alt: { zh: "G1 与傅里叶五指手的人形机器人回放", en: "G1 and Fourier-hand humanoid replay" }, kicker: "EGOHUMANOID · MIMICLITE", title: "Humanoid", caption: "ZED Mini → Human pose → G1 + Fourier hand" },
      manipulation: { type: "video", src: "assets/media/arm-teleop-grasp.mp4", poster: "assets/media/arm-teleop-grasp-poster.jpg", alt: { zh: "FAIRINO FR3 真机遥操作", en: "FAIRINO FR3 teleoperation on real hardware" }, kicker: "SERVO · TELEOP · FORCE", title: "Manipulation", caption: "Reference → Command → Actual" },
      drawry: { type: "image", src: "assets/media/drawry-prototype-poster.png", alt: { zh: "小绘书公开产品原型", en: "Drawry public product prototype" }, kicker: "PRODUCT · AI STORYTELLING", title: "Drawry", caption: "Drawing → Story → Family memory" },
      rp0: { type: "image", src: "assets/media/rp0/rp0-menu.jpg", alt: { zh: "安全吊架上的 Roboto Origin 人形机器人", en: "Roboto Origin humanoid on a safety gantry" }, kicker: "DDC 2026 · RoboParty", title: "RPO", caption: "Build → Train → Walk" },
    },
    a3u: {
      deployment: { type: "video", src: "assets/media/mimiclite-g1-deployment-preview.mp4", fullSrc: "assets/media/mimiclite-g1-deployment.mp4", poster: "assets/media/mimiclite-g1-deployment-poster.jpg", alt: { zh: "用于验证 MimicLite 部署流程的 G1 真机动作回放", en: "G1 real-hardware motion replay used to validate the MimicLite deployment path" }, caption: "G1 motion replay on real hardware" },
      asset: { type: "image", image: "assets/media/mimiclite-a3u-mujoco.png", alt: { zh: "用于 A3U URDF 与关节顺序适配的 MuJoCo 模型视图", en: "MuJoCo model view used for A3U URDF and joint-order adaptation" } },
      retarget: { type: "video", src: "assets/media/mimiclite-retarget-sim.mp4", poster: "assets/media/mimiclite-retarget-sim-poster.jpg", alt: { zh: "MuJoCo sim2sim 中的 PICO 输入与 A3U 策略响应；画面不含真机", en: "Live PICO input and A3U policy response in MuJoCo sim2sim; no real robot is shown" }, caption: "PICO input → policy response in MuJoCo sim2sim · no real robot shown" },
      policy: { type: "video", src: "assets/media/mimiclite-a3u-policy-sim.mp4", poster: "assets/media/mimiclite-a3u-policy-sim-poster.jpg", alt: { zh: "sim2real-base-sim viewer 中运行的 A3U 策略响应；不含 PICO 目标或真机", en: "A3U policy response running in the sim2real-base-sim viewer; no PICO target or real robot is shown" }, caption: "A3U policy response in sim2sim · no PICO target view or real robot shown" },
      teleopHardware: { type: "video", src: "assets/media/mimiclite-a3u-pico-teleop-hardware.mp4", poster: "assets/media/mimiclite-a3u-pico-teleop-hardware-poster.jpg", alt: { zh: "PICO 操作者在真机上遥操作 A3U 人形机器人", en: "PICO operator teleoperating an A3U humanoid on real hardware" }, caption: "PICO operator and A3U in the same real-hardware recording" },
      diagnosis: { type: "image", image: "assets/media/mimiclite-a3u-motion-comparison.png", alt: { zh: "比较动作、机体响应与时序条件的 A3U 仿真诊断图", en: "A3U simulation plots comparing motion, body response and timing conditions" } },
      collision: { type: "image", image: "assets/media/mimiclite-a3u-collision-overlay.png", alt: { zh: "A3U 脚部与机体碰撞几何诊断叠加图", en: "A3U foot and body collision geometry diagnostic overlay" } },
      control: { type: "image", image: "assets/media/mimiclite-a3u-delay-comparison.png", alt: { zh: "比较控制器增益与动作响应的 A3U 仿真图", en: "A3U simulation plots comparing controller gains and motion response" } },
    },
    // The canonical journey uses these roles; the media keys above remain as
    // stable aliases for the existing viewer and older published links.
    a3uStageMedia: {
      deployment: { media: "deployment", visual: "video", label: "G1 / DEPLOYMENT", caption: "REAL HARDWARE · G1 motion replay" },
      model: { media: "asset", visual: "image", label: "MODEL / URDF" },
      collision: { media: "collision", visual: "image", label: "COLLISION / FOOT MODEL" },
      retarget: { media: null, visual: "process", label: "RETARGET / DATA" },
      policy: { media: "policy", visual: "video", label: "POLICY / SIM", caption: "A3U policy response in MuJoCo sim2sim · no PICO target view or real robot shown" },
      stability: { media: "diagnosis", secondaryMedia: "control", visual: "diagnostic", label: "STABILITY DEBUG" },
      teleop: { media: "teleopHardware", visual: "video", label: "PICO TELEOP", caption: "REAL HARDWARE · PICO TELEOP · operator and A3U in frame" },
    },
  };

  const zh = {
    skip: "跳到正文",
    pageTitle: "郭阳溢 Yangyi Guo (Gabric) | 机器人与具身智能",
    metaDescription: "郭阳溢（Yangyi Guo，Gabric），新加坡国立大学硕士在读，机器人与自动化方向。作品集涵盖机器人运动控制、遥操作、人形机器人部署与第一视角数据采集；2027 年 5–8 月可全职实习。也写作 Guo Yangyi 或 guoyangyi。",
    identity: { aliases: "也写作 Guo Yangyi 或 guoyangyi · 线上使用 Gabric 这个名字" },
    a11y: { brand: "郭阳溢首页", primaryNav: "主导航", projectMenu: "项目菜单", projectNavigation: "项目导航", projectDetail: "项目详情", rp0Media: "RPO 活动照片", calibrationChecks: "标定检查" },
    pages: {
      title: "个人介绍与项目", about: "关于郭阳溢 · Yangyi Guo",
      humanoid: "人形机器人部署", teleoperation: "机械臂遥操作与运动控制", egocentric: "第一视角多模态数据采集",
    },
    footerTop: "回到顶部 ↑",
    header: { status: "现在 · 宁波东方理工大学科研实习" },
    nav: { work: "项目", path: "路径", news: "动态", tech: "技术", contact: "联系", resume: "简历", menu: "菜单" },
    menu: { label: "项目" },
    hero: {
      kicker: "郭阳溢 · Yangyi Guo · Gabric",
      titleText: "郭阳溢 · Yangyi Guo",
      title: "<span class=\"title-line title-line--greeting\"><span>你好，</span></span><span class=\"title-line title-line--identity\"><span>我是郭阳溢。</span></span>",
      deck: "我从本科开始做机器人。从机械结构、嵌入式和视觉，逐步做到机械臂控制、人形机器人和多模态数据。现在在宁波东方理工大学朱文韬老师课题组做科研实习。此前在 NUS LV Lab 负责 OmniEgo 第一视角多模态采集系统的集成。相比纯仿真，我更喜欢做真机实验，很多问题也是在实际调试里才真正遇到的。",
      deckHtml: "<span class=\"hero-deck-line\">我从本科开始做机器人。</span><span class=\"hero-deck-line\">从机械结构、嵌入式和视觉，逐步做到机械臂控制、人形机器人和多模态数据。</span><span class=\"hero-deck-line\">现在在宁波东方理工大学朱文韬老师课题组做科研实习。</span><span class=\"hero-deck-line\">此前在 NUS LV Lab 负责 OmniEgo 第一视角多模态采集系统的集成。</span><span class=\"hero-deck-line\">相比纯仿真，我更喜欢做真机实验，很多问题也是在实际调试里才真正遇到的。</span>",
      deckSecond: "",
      deckThird: "",
      primary: "查看项目", secondary: "查看当前项目", scroll: "SCROLL",
      tags: ["人形机器人", "遥操作", "机器人学习", "多模态数据"],
    },
    news: {
      title: "动态",
      items: [
        "2026.11–至今，在<a href=\"https://wentao.live/\" target=\"_blank\" rel=\"noopener noreferrer\">宁波东方理工大学朱文韬老师课题组</a>开展科研实习。",
        "NUS EE5062 Autonomous Systems 课程项目（四人小组，我任负责人）：在 MuJoCo 中用 KUKA 机械臂和 Sharpa 灵巧手完成触觉抓取、搬运与放置；在复用的 YCB 罐子场景中，单个种子的放置 XY 误差为 4.16 mm，<a href=\"https://github.com/yangyi-guo/ee5062-kuka-sharpa\" target=\"_blank\" rel=\"noopener noreferrer\">代码公开在 GitHub</a>。",
        "加入 NUS LV Robotics Lab（至 2026 年 11 月），负责 OmniEgo 第一视角采集设备的系统集成。",
        "在赵昊老师指导下，于清华 AIR 与 RoboParty Lab 担任算法工程师，参与 G1 / A3U 人形机器人的动作数据与策略训练。",
        "获评<a href=\"https://yt.cau.edu.cn/art/2026/4/20/art_39602_1108417.html\" target=\"_blank\" rel=\"noopener noreferrer\">中国农业大学烟台研究院 2026 年五四青年标兵</a>。",
        "加入中科慧灵 CASBOT 任机器人算法实习生，搭建的 FR3 主从遥操作在受控对比中将关节跟踪 RMSE 从 5.95° 降至 1.30°。",
        "获机器人与算法竞赛一等奖。",
      ],
      rp0: "参加 DDC 2026 萝博派对创造营，与团队 36 小时从零组装开源人形机器人 RPO，我负责动作跟踪策略（奶龙捧腹大笑）的训练与真机部署。",
      rp0Interview: "现场采访（微信视频号，中文）↗",
    },
    projects: {
      title: "项目",
      intro: "从人体动作到机器人执行，这些项目记录了数据处理、运动控制与真机调试中的具体工作。",
      egoSubtitle: "可穿戴第一视角多模态采集",
      egoCopy: "六层传感穿戴在同一个人身上：头部 RealSense 与双腕 D405 的 RGB-D，3 个 Vive Tracker 与 Quest 3S 的位姿，数据手套与 sEMG，16 路 MEMS 环形麦克风阵列，掌心压力与霍尔触觉。各设备时钟通过 t = a·d + b 线性映射到主机单调时钟，配合断线续录与分路供电，按 4 小时连续采集设计。",


      open: "查看详情",
      humanoid: "EgoHumanoid · MimicLite · G1 / A3U",
      humanoidCopy: "EgoHumanoid 将 PICO / SMPL 人体动作与 RGB 重采样到同一时间线，写入 HDF5，再在 MuJoCo 中以 G1 和 Fourier 五指手模型同步回放，检查坐标系与关节映射。MimicLite 先复现开源 G1 部署链路，包括 sim2sim、Orin 端侧推理和 ZMQ bridge。之后我把链路迁移到 31 自由度 A3U，适配 URDF / MJCF 与位置控制接口，用 HHTools 重定向动作数据，训练 PPO 动作跟踪策略并上真机。离开时站立与复杂动作仍在调整。",
      manipulation: "机械臂运动控制、遥操作与力交互",
      manipulationCopy: "独立开发样条运动 SDK：位置用五次多项式插值、姿态用 Rodrigues 插值，转角处以 Fillet / Zone 过渡，按 4 ms 周期流式下发 ServoCart 目标点，已用于莆田 PUMA 鞋厂产线。随后把这套插值用于 FAIRINO FR3 主从遥操作，结合输入滤波与前瞻补偿降低关节跟踪误差，并协助同事完成 2-DoF 力反馈实验。",
      drawry: "AI 亲子故事产品",
      drawryCopy: "孩子画下的人物和场景，会变成可以一起读的故事与分镜。小绘书的原型把上传画作、生成故事和家庭空间连在一起，原画与故事可以保存下来，留给孩子和家长以后翻看。我在团队里负责功能细化和交互逻辑，并参与原型设计。",
    },
    path: {
      title: "我的路径",
      profileLink: "中国农业大学 · 郭阳溢人物报道",
      intro: "本科阶段我就开始做机器人，最早完成了一套同时涉及机械、嵌入式和视觉的物流搬运机器人。之后做过视觉部署、机械臂控制和真机实验，2026 年开始接触 Whole‑body VLA 和人形机器人，随后在 NUS 做第一视角多模态采集，现在在宁波东方理工大学做科研实习。",
      originKicker: "本科毕业设计 · 真机",
      originCaption: "物流搬运机器人：目标识别、搬运、定点放置与返回",
      items: [
        { title: "第一套完整机器人系统", copy: "本科毕业设计中，我把机械结构、STM32 控制与树莓派上的 OpenCV 视觉接到一起，完成识别、搬运、定点放置和返回。第一次需要为整台机器人的运行负责，也由此开始重视模块之间的接口与调试。" },
        { title: "视觉部署", copy: "在无人机亚洲象检测项目中，我处理数据、训练并优化 YOLOv11，将模型部署到边缘设备，再用真实视频流和现场测试检查效果。关注点也从离线模型结果，延伸到计算资源和实际拍摄条件。" },
        { title: "机械臂与力控制", copy: "在中科慧灵实习时，我开发样条运动 SDK、搭建主从遥操作，协助同事完成力反馈实验，并搭建阻抗 / 导纳实验的运行入口，在真机上运行了阻抗与导纳实验。真机上的停顿、抖动和接触响应，让我开始把控制周期、滤波、坐标变换、动力学补偿和安全保护放在一起考虑。" },
        { title: "Whole‑body VLA 与 Humanoid", copy: "参与 Whole‑body VLA / WAM 的数据工作时，我实现 PICO、SMPL 与 RGB 同步，整理 HDF5 数据和动作映射，并检查回放质量。在 EgoHumanoid 与 MimicLite 中继续处理五指手模型、G1 部署和 A3U 适配，逐步接触人体数据到机器人动作的完整过程。" },
        { title: "OmniEgo 第一视角多模态采集", copy: "来到 NUS 后，我负责 OmniEgo 可穿戴采集系统的系统集成，把头部与腕部深度相机、Vive Tracker、Quest、数据手套、肌电、16 麦阵列和压力传感接进同一次采集。设备变多后，我重点处理统一时钟、断线续录和四小时供电。" },
        { title: "宁波东方理工科研实习", copy: "2026 年 11 月至今，我在宁波东方理工大学朱文韬老师课题组做科研实习，方向是 Robot Use Agent：由大模型智能体驱动机器人完成操作任务。目前在 8 项仿真操作任务上评测不同的 agent harness 架构，比较成功率、Token 消耗和耗时。" },
      ],
    },
    academic: {
      identity: "新加坡国立大学 · 硕士在读 · 机器人与自动化方向 · 2027.05–08 可全职实习",
      degreeLabel: "学位",
      degree: "新加坡国立大学 · 硕士在读 · 2026–2028",
      programmeLabel: "专业",
      programme: "Smart Industries and Digital Transformation",
      trackLabel: "方向",
      track: "Robotics and Automation",
    },
    tech: {
      title: "常用技术与平台",
      groups: [
        { title: "机器人与控制", copy: "实现路径插值、实时指令下发与输入滤波，协助同事完成力反馈实验，并在真机上调试连续性和响应。" },
        { title: "人体数据与动作", copy: "把传感器记录对齐到统一时间轴，处理人体到机器人的动作映射，并用回放检查数据质量。" },
        { title: "仿真与硬件", copy: "接入机器人模型和设备接口，在仿真中检查动作，再用真机响应定位模型、时序与控制问题。" },
      ],
    },
    contact: {
      avail: "2027 年 5–8 月可全职实习",
      title: "欢迎联系我。",
      copy: "我希望继续交流机器人控制、人形机器人与人体数据相关的工作。真机调试和示范采集中遇到的问题，以及研究合作与工作机会，都欢迎通过邮件联系我。",
      interests: "研究之外，我最近也在关注世界模型，以及能操作真实机器人的 Robot Use Agent 和 harness，欢迎来聊。",
    },
    snapshot: {"role":"我的职责","result":"已完成工作","status":"离开时状态","humanoid":{"role":"数据同步与回放、G1 部署复现、A3U 模型与接口适配。","result":"完成 G1 部署与 A3U 真机遥操作验证。","status":"修正时钟对齐后，后续测试显示正常响应时序；到 2026 年 9 月我离开时，复杂动作质量仍在调整。"},"manipulation":{"role":"独立开发样条运动 SDK，搭建 FR3 主从遥操作。","result":"SDK 已用于莆田 PUMA 鞋厂；完成主从臂真机跟随。","status":"运动控制与主从跟随已有真机记录；FAIRINO 阻抗 / 导纳实验已在真机上运行。"}},
    project: { back: "全部项目", next: "下一个项目" },
    home: {
      "hero": {
        "ctaPath": "看看我的路径",
        "interests": { "label": "研究兴趣", "items": ["人形机器人", "遥操作", "机器人学习", "多模态数据"] },
        "links": {
          "label": "邮箱与主页",
          "email": "邮箱"
        }
      },
      "path": {
        "open": "查看项目",
        "hint": "滚动或点选左侧切换",
        "navLabel": "路径阶段",
        "next": "下一站",
        "toProjects": "接下来：项目",
        "resume": "简历条目",
        "lab": "课题组主页",
        "stops": [
          {
            "short": "第一台机器人",
            "org": "华北科技学院 · 本科毕业设计",
            "metric": "优秀毕业设计 · 2024",
            "place": "华北科技学院",
            "value": "优秀毕业设计",
            "label": "本科毕业设计 · 物流搬运机器人",
            "fact": "本科毕业设计中，我把机械结构、STM32 控制与树莓派上的 OpenCV 视觉接到一起，完成识别、搬运、定点放置和返回。",
            "quote": "第一次需要为整台机器人的运行负责，也由此开始重视模块之间的接口与调试。",
            "toc": "优秀毕业设计 · 2024",
            "kind": "2024",
            "note": ""
          },
          {
            "short": "野外视觉",
            "org": "中国铁塔 · 无人机亚洲象检测",
            "metric": "难例迭代后误报降低 85%",
            "place": "中国铁塔",
            "value": "−85%",
            "label": "难例迭代后的误报变化，模型部署在边缘端",
            "fact": "在无人机亚洲象检测项目中，我处理数据、训练并优化 YOLOv11，将模型部署到边缘设备，再用真实视频流和现场测试检查效果。",
            "quote": "关注点也从离线模型结果，延伸到计算资源和实际拍摄条件。",
            "toc": "误报 −85% · 边缘端部署",
            "kind": "边缘端",
            "note": ""
          },
          {
            "short": "机械臂与力",
            "org": "中科慧灵 CASBOT · 机器人算法实习生",
            "metric": "关节跟踪 RMSE 5.95° → 1.30°",
            "place": "中科慧灵",
            "value": "5.95° → 1.30°",
            "label": "关节跟踪 RMSE：滤波 + 在线五次插值 + 前瞻补偿，受控对比",
            "fact": "在中科慧灵实习时，我开发样条运动 SDK、搭建主从遥操作，协助同事完成力反馈实验，并搭建阻抗 / 导纳实验的运行入口，在真机上运行了阻抗与导纳实验。",
            "quote": "真机上的停顿、抖动和接触响应，让我开始把控制周期、滤波、坐标变换、动力学补偿和安全保护放在一起考虑。",
            "toc": "RMSE 5.95° → 1.30° · 受控对比",
            "kind": "受控对比",
            "note": "曲线为单次原始运行记录，数字来自受控对比。"
          },
          {
            "short": "人形机器人",
            "org": "清华 AIR 与 RoboParty Lab（赵昊老师指导）· 算法工程师",
            "metric": "约 300 条示范 · 50 Hz 训练时间线",
            "place": "清华 AIR",
            "value": "~300",
            "label": "示范同步到 50 Hz 训练时间线",
            "fact": "参与 Whole‑body VLA / WAM 的数据工作时，我实现 PICO、SMPL 与 RGB 同步，整理 HDF5 数据和动作映射，并检查回放质量。",
            "quote": "在 EgoHumanoid 与 MimicLite 中继续处理五指手模型、G1 部署和 A3U 适配，逐步接触人体数据到机器人动作的完整过程。",
            "toc": "~300 条示范 · 50 Hz 时间线",
            "kind": "数据",
            "note": ""
          },
          {
            "short": "可穿戴采集",
            "org": "NUS LV Robotics Lab",
            "metric": "3 台深度相机 · 3 个 Tracker · 16 麦阵列",
            "place": "NUS",
            "value": "t = a·d + b",
            "label": "把每个设备时间映射到主机单调时钟",
            "fact": "来到 NUS 后，我负责 OmniEgo 可穿戴采集系统的系统集成，把头部与腕部深度相机、Vive Tracker、Quest、数据手套、肌电、16 麦阵列和压力传感接进同一次采集。",
            "quote": "设备变多后，我重点处理统一时钟、断线续录和四小时供电。",
            "toc": "统一时钟 · t = a·d + b",
            "kind": "统一时间基准",
            "note": ""
          },
          {
            "short": "科研",
            "org": "宁波东方理工大学 · 科研实习",
            "period": "2026.11–至今",
            "nowLabel": "至今",
            "present": "至今",
            "metric": "2026.11–至今 · Robot Use Agent",
            "place": "东方理工",
            "value": "8 项任务 × 10 次评测",
            "label": "",
            "toc": "Robot Use Agent",
            "kind": "进行中",
            "note": ""
          }
        ],
        "panes": {
          "s1clip": "本科毕业设计真机",
          "s1stills": "同一次运行",
          "s1steps": [
            "识别",
            "搬运",
            "定点放置",
            "返回"
          ],
          "s2": "工作流程，非现场画面",
          "s2flow": [
            "处理数据",
            "训练并优化 YOLOv11",
            "部署到​边缘设备",
            "真实视频流​与现场测试"
          ],
          "s2loop": "难例迭代 · 误报 −85%",
          "s3plot": "真机记录 · J2 · 125 Hz",
          "s3clip": "FAIRINO FR3 · 主从遥操作",
          "s3sync": "单次运行记录，与右侧视频不同步",
          "s3syncUp": "单次运行记录，与上方视频不同步",
          "s3legend": [
            "连续指令",
            "实测位置",
            "指令 − 实测"
          ],
          "s3alt": "FR3 主从遥操作的一次真机记录：J2 关节的连续指令、实测位置，以及两者之差",
          "s4zed": "第一视角 ZED 画面",
          "s4sim": "MuJoCo · G1 + 五指手",
          "s4alt": "左：佩戴者的第一视角 ZED 画面；右：同一段动作在 MuJoCo 中回放到 G1 与五指手",
          "s5": "六层感知，各自的时钟",
          "s5lanes": [
            {
              "n": "深度相机",
              "s": "头部 / 腕部"
            },
            {
              "n": "Vive Tracker",
              "s": "身体位姿"
            },
            {
              "n": "Quest",
              "s": "头显"
            },
            {
              "n": "数据手套",
            "s": "+ 肌电"
            },
            {
              "n": "16 麦阵列",
              "s": ""
            },
            {
              "n": "压力传感",
              "s": ""
            }
          ],
          "s5role": "系统集成",
          "s5alt": "示意：六层感知设备各自按自己的时钟采样，下方是统一的主机时钟",
          "s6now": "状态 · 进行中",
          "s6where": "朱文韬老师课题组",
          "s6inst": "宁波东方理工大学",
          "s5instant": "同一时刻",
          "hostNow": "主机时钟 · 现在",
          "deviceTime": "设备时间",
          "mappedHost": "映射 → 主机",
          "s6strip": "到这里为止的六段",
          "s1alt": "本科毕业设计的物流搬运机器人在真机上运行",
          "s3clipAlt": "FAIRINO FR3 从臂在主从遥操作下抓取"
        },
        "nextStop": "2027.05–08 可全职实习",
        "nextWhat": "可全职实习",
        "skip": "跳到项目",
        "today": "今天",
          "nowLabel": "至今",
          "present": "至今",
        "contact": "发邮件联系我",
        "contactMe": "联系我",
        "ended": "已结束"
      },
      "projects": {
        "kicker": "由近到远 · 2025–2026",
        "hook": {
          "rp0": "36 小时内完成开源人形机器人 RPO 的整机组装，并训练其复现“奶龙捧腹大笑”动作的跟踪策略。我负责该策略的训练与真机部署。",
          "egocentric": "六层传感，统一时钟：面向第一视角人体数据的多模态同步采集系统。",
          "humanoid": "从人体动作到人形机器人：多源数据同步、跨本体动作重定向与策略部署。",
          "manipulation": "工业机械臂的样条轨迹插值、主从遥操作与 2-DoF 力反馈实验。",
          "drawry": "以儿童绘画为起点的 AI 故事绘本产品原型。"
        },
        "rp0": {
          "kicker": "2026.12.05–07 · DDC 2026 · RoboParty 创造营",
          "title": "从零组装​开源人形机器人 RPO",
          "parts": "从零件到行走",
          "policy": "动作跟踪策略",
          "height": "身高",
          "cta": "看完整过程 →",
          "altTorso": "郭阳溢手持组装好的 RPO 躯干",
          "altGantry": "安全吊架上的 RPO",
          "altWalk": "RPO 在地面行走",
          "altTrain": "郭阳溢在笔记本上训练并部署动作跟踪策略"
        },
        "meta": {
          "egocentric": "NUS LV Robotics Lab · 2026.08–11",
          "humanoid": "清华 AIR 与 RoboParty Lab · 2026.05–09",
          "manipulation": "中科慧灵 CASBOT · 2025.12–2026.05",
          "drawry": "产品团队 · 2025–2026"
        },
        "facts": {
          "egocentric": [
            "层传感穿戴在一个人身上，从视觉到触觉",
            "路 MEMS 麦克风，组成头顶环形阵列",
            "按连续 4 小时采集设计"
          ],
          "humanoid": [
            "条原始示范，同步到 50 Hz 训练时间线",
            "A3U（A3Ultra）人形机器人，适配 MimicLite PPO 跟踪",
            "三指手换成 Fourier 五指手模型"
          ],
          "manipulation": [
            "每 4 ms 下发一个 ServoCart 目标点",
            "FAIRINO FR3 主从遥操作控制频率",
            "关节跟踪 RMSE，受控对比"
          ]
        },
        "legendLabel": "素材标签说明",
        "status": {
          "ended": "已结束",
          "prototype": "产品原型"
        },
        "open": "查看项目",
        "openLabel": {
          "rp0": "看完整过程：RPO 项目",
          "egocentric": "查看项目：OmniEgo",
          "humanoid": "查看项目：人形机器人",
          "manipulation": "查看项目：Manipulation & Control",
          "drawry": "查看项目：小绘书"
        },
        "pv": {
          "egocentric": "MuJoCo 数字孪生",
          "humanoid": "G1 + 五指手",
          "manipulation": "莆田 PUMA 鞋厂产线",
          "drawing": "孩子的画",
          "story": "产品原型 · 故事分镜",
          "humanoidReal": "G1 真机部署"
        },
        "mediaChip": {
          "manipulation": "REAL · 莆田 PUMA 产线"
        },
        "tryChip": {
          "hands": "可以动手",
          "browse": "可以翻看"
        },
        "figLabel": {
          "humanoid": "A3U 仿真诊断图",
          "manipulation": "规划器输出，非真机轨迹"
        },
        "fig": {
          "egoHead": "各设备时间戳统一映射到主机时钟",
          "egoBody": "每个设备的时钟都会漂移，传输到达时间也有抖动。各设备时间戳统一映射到主机单调时钟，再记录原始时间与接收时间。",
          "clockAria": "示意图：设备时钟的刻度映射到主机时钟",
          "clockMode": "时间基准",
          "humanoid": "响应延迟定位到时钟不同步；修正时序后，后续测试显示正常响应时序。",
          "a3uMode": "诊断图",
          "a3uCond": "条件对比",
          "a3uGain": "增益对比",
          "a3uAltCond": "A3U 仿真诊断图（条件对比）中的根部倾角分图：七种条件下根部倾角在 8 秒仿真中的变化。链接打开完整的四幅分图。",
          "a3uAltGain": "A3U 仿真诊断图（增益对比）中的根部倾角分图：三组增益下根部倾角在 8 秒仿真中的变化。链接打开完整的四幅分图。",
          "a3uOpen": "在新标签页打开完整的四幅分图",
          "motionAria": "五个路点上的五次插值与 Fillet / Zone 路径，以及沿路径速度",
          "modeLabel": "转角方式",
          "radius": "转角半径",
          "points": "点",
          "quintic": "五次插值",
          "waypoints": "离散路点",
          "speed": "沿路径速度"
          ,"timelineLabel": "采集时间轴"
          ,"retargetLabel": "重定向视图"
          ,"timelineAria": "示意图：六路数据在主机时钟上对齐，抓取时肌电与触觉同时响应"
          ,"timelineCaption": "示意：六路数据在主机时钟上对齐，抓取时肌电与触觉同时响应"
          ,"clockCaption": "示意：五路数据按主机时钟对齐。"
          ,"retargetAria": "示意图：同一段 SMPL 动作重定向到 G1 与 A3U，关节限位处跟踪误差上升"
          ,"retargetCaption": "示意：同一段 SMPL 动作重定向到 G1 与 A3U，关节限位处跟踪误差上升"
          ,"retarget": {
            "simChip": "SIM · A3U 策略",
            "realChip": "REAL · A3U 真机",
            "caption": "同一套 A3U 动作跟踪流程，左为仿真，右为真机。"
          }
        },
        "figLink": {
          "egocentric": "读这一章",
          "humanoid": "看我如何排查 A3U 稳定性",
          "manipulation": "在项目页里自己拖动半径"
        },
        "role": {
          "egocentric": "我负责系统集成与硬件架构设计：设备接入、时间同步与记录，以及统一时间基准、容错录制和供电方案。"
        },
        "factNotes": {
          "egocentric": [
            "",
            "我离开时 15 路有效、1 路受损"
          ],
          "manipulation": [
            "规划器下发周期",
            "",
            ""
          ]
        },
        "chaptersLabel": "项目内页章节",
        "try": {
          "egoTime": "拨一下：设备时钟 → 主机时钟",
          "egoReplay": "拖动三视角同步回放",
        "a3u": "准备姿态与真机响应对照",
          "motion": "拖动 Fillet / Zone 转角半径",
          "teleop": "记录信号回放",
          "drawry": "点开一幅画的四个产品状态"
        },
        "xref": "见路径 03",
        "xrefLabel": "关节跟踪 RMSE 5.95° → 1.30°，见路径 03",
        "xrefEgocentric": "可穿戴采集",
        "xrefHumanoid": "人形机器人",
        "xrefLabelEgocentric": "见路径 05",
        "xrefLabelHumanoid": "见路径 04"
      },
      "chips": {
        "real": "真机拍摄",
        "sim": "仿真",
        "data": "我的记录或规划器输出",
        "sch": "非实测"
      },
      "news": {
        "types": {
          "now": "现在",
          "event": "活动",
          "course": "课程项目",
          "honor": "荣誉",
          "award": "奖项"
        }
      },
      "contact": {
        "loopLabel": "本科物流机器人 · 真机",
        "loopCaption": "本科物流机器人部署循环，真机录像。",
        "linksLabel": "社交主页",
        "pagesLabel": "专题页面"
      }
    },
    rp0: {
      "kicker": "01 / DDC 2026 · RoboParty 创造营 · 2026.12.05–07",
      "title": "36 小时组装​开源人形机器人 RPO",
      "lead": "2026 年 12 月 5–7 日，在上海张江科学会堂举办的 DDC 2026 地瓜机器人开发者大会上，我参加了 RoboParty 萝博派对创造营：36 小时内，从一箱零件开始组装一台约 1.25 m 高的全开源双足人形机器人萝博头原型机（Roboto Origin，RPO）。组装由全队一起完成，我负责该策略的训练与真机部署。",
      "stepsTitle": "从零件到行走",
      "stepsIntro": "四个步骤，从结构装配到地面行走。",
      "provenance": "现场照片 · DDC 2026",
      "steps": [
        { "title": "组装", "copy": "全队一起完成结构件、关节电机模组、线束与电池主控的装配。" },
        { "title": "标定", "copy": "逐个关节核对电机 ID、方向与零位，确认 IMU 读数后再上电。" },
        { "title": "训练", "copy": "基于官方 roboparty_train（Isaac Lab + RSL-RL）训练动作跟踪策略，让 RPO 复现“奶龙捧腹大笑”的参考动作；sim2sim 验证后导出 ONNX，通过 ROS 2 部署到真机。" },
        { "title": "上机", "copy": "通过 ROS 2 部署框架上机：先在吊架保护下上电站立，再放到地面行走。" }
      ],
      "calibrateChecks": ["电机 ID", "方向", "零位", "IMU"],
      "takeawayTitle": "我带走的经验",
      "takeaway": "组装与标定占用了大部分时间。部署前，团队逐一核对了各关节的电机 ID、转向与零位，随后开展策略的真机测试。",
      "interview": "现场采访（中文，微信视频号）↗"
    },
    ego: {
      "kicker": "02 / NUS LV Robotics Lab · 2026.08–11",
      "lead": "OmniEgo 是一套可穿戴采集设备，记录一个人看到、听到、做了和感受到的内容：第一视角 RGB-D、手部与身体动作、肌电、触觉和音频，让这些数据能一起用于机器人学习。具体包括头部 RealSense 与双腕 D405 的 RGB-D、3 个 Vive Tracker 与 Quest 3S 的位姿、数据手套与 sEMG、16 路 MEMS 环形麦克风阵列，以及掌心压力与霍尔触觉；各设备时钟通过 t = a·d + b 映射到主机单调时钟，配合断线续录与分路供电，按 4 小时连续采集设计。",
      "leadSecond": "我负责系统集成：设备接入、统一时间基准与同步验证、容错记录，以及面向 4 小时采集的供电规划。",
      "secondaryLabel": "我的职责",
      "focusItems": [
        "设备接入",
        "时间同步",
        "记录与质检",
        "供电规划"
      ],
      "rig": {
        "title": "一个人身上的六层感知",
        "intro": "V1.2 保留原有设备组合，计划补上长时间采集所需的时间校准、容错记录和分路供电。",
        "layers": [
          {
            "name": "视觉",
            "copy": "第一视角画面加双腕近距离深度，通过 USB 3 接入。"
          },
          {
            "name": "身体跟踪",
            "copy": "左腕、右腕和胸部的 6DoF 位姿；腕部 D405 与同侧 Tracker 刚性固定。"
          },
          {
            "name": "头显与交互",
            "copy": "头显位姿、交互事件和应用日志，通过 USB 或 Wi-Fi 导出。"
          },
          {
            "name": "手部与生理",
            "copy": "肌电、手部姿态和面部信号，分别经厂商接收端与 SDK 接入。"
          },
          {
            "name": "音频",
            "copy": "装在头顶；我离开时 15 路有效、1 路受损，阵列标定前需要修复或屏蔽。"
          },
          {
            "name": "触觉与形变",
            "copy": "握持压力和前臂肌肉形变，经信号调理、ADC 和 MCU 采集。"
          }
        ],
        "explored": "另外采购用于评估的模态：bHaptics TactGlove 触觉反馈手套、TGAM 脑电模块和 6 路 MOX 电子鼻。",
        "simCaption": "MuJoCo 数字孪生（示意）：每个传感器的颜色对应旁边列表中的传感层。右上角的小窗是仿真中头部 RealSense 视角的 RGB 与深度画面。"
      },
      "arch": {
        "title": "传感器 → 接入适配\u200b → \u200b一台采集主机",
        "intro": "数据和状态从左到右进入一台 x86 采集主机（32 GB 内存）：独立采集进程运行 RealSense SDK 2.0、SteamVR 和各厂商适配层，统一会话与状态管理，配合统一时间服务、容错记录和 4 TB NVMe SSD。",
        "caption": "硬件架构 V1.2 工程改进建议（2026.09），依据 V1.1 重绘。图中连线均为方案，不代表已完成实测。",
        "open": "查看原图"
      },
      "time": {
        "title": "让每一路数据\u200b落在同一根时间轴上",
        "why": "为什么",
        "whyCopy": "每个设备的时钟都会漂移，传输到达时间也有抖动。各设备时间戳统一映射到主机单调时钟，同时保留原始时间与接收时间。",
        "how": "怎么做",
        "howCopy": "用 t = a·d + b 把每个设备时间映射到主机单调时钟（a 修正漂移，b 修正偏移）。保留原始设备时间、接收时间和可取得的计数器；重连后重新估计映射；SDK 缺失的字段显式标注。",
        "check": "怎么验证",
        "checkCopy": "同步事件发生器给每一路数据打共同标记：LED 给相机、声音给麦克风、电气边沿给有线输入。然后看残差、漂移、丢帧和重连后的时间跳变。",
        "note": "D405 使用事件对齐检查，曝光时刻由设备自身决定。",
        "demoLabel": "示意",
        "raw": "设备时间",
        "mapped": "映射到主机",
        "host": "主机时钟",
        "device": "设备时钟",
        "rawReadout": "偏移 ≈ 60 ms · 漂移 ≈ 800 ppm",
        "mappedReadout": "拟合 a、b 后残差 ≈ 0",
        "demoNote": "示意数值，非实测。",
        "sensorDepth": "深度相机",
        "sensorVive": "Vive Tracker",
        "sensorQuest": "Quest",
        "sensorGlove": "数据手套 + 肌电",
        "sensorPressure": "压力传感"
      },
      "power": {
        "title": "按连续 4 小时\u200b来设计",
        "items": [
          {
            "title": "电池容量",
            "copy": "容量 Wh ≥ 平均功率 × 4 h ÷ 效率 × 余量系数（例如 1.25），再按峰值电流、可用容量和温升修正；每一路配 BMS、保险和限流。"
          },
          {
            "title": "分路供电",
            "copy": "P1 主机与内置 SSD · P2 USB 外设与 ADC · P3 Quest · P4 可选触觉。四路相互独立，单路故障或干扰仅影响本路。"
          },
          {
            "title": "容错记录",
            "copy": "缓存、分段写盘、校验和、掉线告警与缺口标记。单路故障时其余通道继续记录；会话清单保存设备配置、标定、同步残差和异常日志。"
          },
          {
            "title": "验证顺序",
            "copy": "单设备接口与功耗 → 全链路台架连续 4 小时 → 佩戴运动、遮挡与无线共存 → 回放核验同步误差与数据完整性。"
          }
        ]
      },
      "status": {
        "title": "停在哪里",
        "copy": "2026 年 11 月我转去宁波东方理工大学科研实习，当时 V1.2 仍在验证中。这一页记录转岗前完成的设计与集成工作，最终测评结果待后续补充。"
      }
    },
    humanoid: {
      kicker: "03 / 清华 AIR 与 RoboParty Lab · 2026.05–09",
      secondaryLabel: "我的工作",
      streamNotes: ["采集、同步与动作映射", "开源复现与跨机型适配"],
      lead: "人形机器人上的工作分成 EgoHumanoid 和 MimicLite 两部分。EgoHumanoid 里搭建采集与回放流程，接入五指手模型。MimicLite 基于开源方案复现 G1 部署，随后适配 A3U（A3Ultra）的模型、动作数据和真机接口。具体把 PICO / SMPL 人体动作与 RGB 重采样对齐、写入 HDF5，在 MuJoCo 中以 G1 和 Fourier 五指手模型同步回放，逐帧核对坐标系与关节映射；再复现 sim2sim、Orin 端侧推理与 ZMQ bridge，适配 URDF / MJCF、位置控制接口和 HHTools，训练 PPO 动作跟踪策略并上真机。",
      egoTitle: "时间同步与机器人回放",
      egoIntro: "我通过重采样、插值和丢帧处理对齐 RGB 与 SMPL 数据，接入 HDF5 / SVO2 记录与 G1 回放。针对手模型不匹配，我将旧三指手替换为 Fourier 五指模型，再通过同步回放检查坐标、关节映射和姿态跳变。",
      facts: [
        { label: "输入", value: "PICO + ZED Mini RGB-D" },
        { label: "记录", value: "HDF5 + SVO2" },
        { label: "对齐", value: "60 Hz RGB + 100 Hz SMPL → 50 Hz" },
        { label: "回放", value: "G1 + Fourier 五指手" },
      ],
      mimicTitle: "从 G1 到 A3U",
      mimicIntro: "基于开源 MimicLite，我先复现 G1 的 sim2sim、Orin 推理与通信部署，再适配 A3U 的关节顺序、控制接口和动作数据。迁移中更花时间的是定位本体差异：结合碰撞模型、控制增益和响应曲线，迭代训练并验证真机动作。",
      syncSource: "三段画面来自同一条回放链路；切换焦点不会改变共享时间轴。",
      stageMeta: { context: "要解决的问题", evidence: "实现与验证", result: "结果与边界" },
      g1SummaryLabel: "G1",
      g1Title: "G1 部署与真机验证",
      g1Copy: "基于开源 MimicLite，我复现 G1 部署流程，搭建 Orin 推理环境并测试 inline、ZMQ + bridge 通信，再用行走、跳跃和运动参考动作检查真机执行，确认从策略推理到机器人动作的对应关系。",
      g1MediaLabel: "MIMICLITE · UNITREE G1",
      g1MediaCaption: "真机任务 · 扔垃圾",
      g1OnCamera: "画面人物：郭阳溢",
      g1MotionsLabel: "REFERENCE MOTIONS",
      a3uCaseLabel: "A3U",
      a3uSteps: [
        { kicker: "01 / ROBOT MODEL", title: "A3U 模型适配", copy: "我把 A3U 已有的 URDF 接入工程，核对关节定义与顺序，适配初始配置和位置控制接口，为动作重定向与部署准备新本体模型。" },
        { kicker: "02 / RETARGET", title: "A3U 动作 retarget", copy: "针对 G1 动作直接迁移后质量下降的问题，我适配 HHTools 重定向流程，用 any4hdmi 检查生成动作并筛除低质量结果，再将可用数据送入 A3U 训练。" },
        { kicker: "03 / TRAINING", title: "A3U Policy 训练", copy: "我用重新整理的 A3U 动作数据迭代训练，在 sim2sim 中检查后部署到真机。第一版能够行走，但站立和复杂动作仍不稳定，需要继续调整数据和训练参数。" },
        { kicker: "04 / REAL ROBOT", title: "真机稳定性调试", copy: "面对仿真正常、真机高频抖动的差异，我分别检查足底碰撞、响应时序和控制增益，协作调整策略与数据以减少受保护真机测试中的抖动。响应延迟定位到时钟不同步，修正后在后续测试中未再出现。" },
        { kicker: "05 / PICO TELEOP", title: "PICO 遥操作", copy: "我先在 MuJoCo 中检查 PICO 输入与策略响应，再接入 A3U 真机，核对动作对应、响应时序与稳定性，完成手臂、身体动作和行走测试。" },
      ],
      a3uStageOrder: ["deployment", "model", "collision", "retarget", "policy", "stability", "teleop"],
      a3uStageLabels: {
        deployment: "G1 / DEPLOYMENT",
        model: "MODEL / URDF",
        collision: "COLLISION / FOOT MODEL",
        retarget: "RETARGET / DATA",
        policy: "POLICY / SIM",
        stability: "STABILITY DEBUG",
        teleop: "PICO TELEOP",
      },
      a3uStages: {
        deployment: {
          kicker: "01 / G1 / DEPLOYMENT",
          title: "G1 上的部署链路",
          copy: "我复现开源 MimicLite 的 G1 部署：先完成电脑端 sim2sim，再搭建机载 Orin 推理环境，测试 inline 与 ZMQ + bridge 通信，最后用参考动作核对真机执行。工作重点是把模型、推理和机器人接口接通并逐段验证。",
          media: "deployment",
          visual: "video",
          visualLabel: "SIM2SIM → ORIN → REAL G1",
          caption: "REAL HARDWARE · G1 动作复现",
          context: "同一策略需要从电脑验证转到机载推理，并接入真机通信。",
          evidence: "Orin 部署与推理、inline / ZMQ + bridge 通信测试。",
          result: "完成机载部署与通信测试，并验证行走、跳跃和运动参考动作。",
        },
        model: {
          kicker: "02 / MODEL / URDF",
          title: "A3U 模型与接口",
          copy: "我接入 A3U 已有的 URDF 与模型文件，重新核对关节顺序、初始姿态和动作维度，再按位置输入为主的真机 SDK 适配部署接口。这一步先解决模型与指令是否对应，避免将接口错误带入后续训练。",
          media: "asset",
          visual: "image",
          visualLabel: "MUJOCO MODEL",
          context: "A3U 的关节定义、模型文件和真机接口都与 G1 不同。",
          evidence: "接入 URDF / MJCF，核对关节顺序、初始配置与位置接口。",
          result: "完成新本体模型与接口适配，用于后续动作重定向和策略验证。",
        },
        collision: {
          kicker: "03 / COLLISION / FOOT MODEL",
          title: "脚底与碰撞体",
          copy: "排查 A3U 的站立抖动时，我检查足底和全身碰撞体的位置与范围，并尝试 Capsule 脚部简化模型。碰撞几何、Kp / Kd 和动作延迟分开验证，避免仅凭仿真画面就把真机问题归因于某一个参数。",
          media: "collision",
          visual: "image",
          visualLabel: "COLLISION OVERLAY",
          context: "脚底接触和碰撞几何会直接影响站立与落脚。",
          evidence: "核对四视角碰撞体叠加图，比较脚部简化方案。",
          result: "确认碰撞体位置与范围；对真机稳定性的影响还需结合控制参数判断。",
        },
        retarget: {
          kicker: "04 / RETARGET / DATA",
          title: "动作数据 retarget",
          copy: "G1 的动作在 A3U 上能够运行，但不能直接保留原来的动作质量。我适配 HHTools 重定向流程，将 PICO / SMPL 动作转为 A3U 训练数据，再用 any4hdmi 检查输出并人工筛选低质量结果，减少不合适动作进入训练。",
          media: null,
          visual: "process",
          visualLabel: "PICO / SMPL → RETARGET → NPZ → TRAINING",
          process: ["PICO / SMPL", "motion retarget", ".npz", "policy training"],
          context: "G1 的 motion 不能直接解决 A3U 的本体差异，需要重新准备数据。",
          evidence: "适配 HHTools，生成 .npz，并用 any4hdmi 检查动作。",
          result: "接通自采、重定向、筛选与训练流程；仍需人工处理部分低质量结果。",
        },
        policy: {
          kicker: "05 / POLICY / SIM",
          title: "Policy 与仿真响应",
          copy: "我使用重定向后的 A3U 数据迭代策略训练，先通过 sim2sim 检查动作，再部署到真机验证。第一版已经能够行走，但站立和复杂动作仍不稳定；数据比例与训练参数继续调整，本体碰撞差异则在真机调试中单独排查。",
          media: "policy",
          visual: "video",
          visualLabel: "POLICY RESPONSE · SIM2SIM",
          caption: "A3U policy 在 MuJoCo 中的 sim2sim 响应 · 未显示 PICO target 或真机",
          context: "新本体需要重新准备动作数据，并验证策略能否迁移到真机。",
          evidence: "A3U 数据训练、sim2sim 检查与受保护真机验证。",
          result: "仿真中可以行走，随后也完成了真机部署；站立和复杂动作仍不稳定。",
        },
        stability: {
          kicker: "06 / STABILITY DEBUG",
          title: "真机稳定性调试",
          copy: "面对仿真正常、真机高频抖动的差异，我对照身体响应与关节目标，检查碰撞、时序和控制增益，并协作调整策略与数据，减少受保护真机测试中的抖动。另外将响应延迟定位到时钟不同步，修正时序后，后续测试未再出现该延迟。",
          media: "diagnosis",
          secondaryMedia: "control",
          visual: "diagnostic",
          visualLabel: "RESPONSE / GAIN DIAGNOSTICS",
          context: "准备姿态在仿真正常，真机却出现高频抖动和 CLI 首帧跳变。",
          evidence: "对照身体响应与关节目标，检查接触几何、Kp / Kd 和动作延迟，并定位、修正时钟不同步。",
          result: "协作调整后，受保护真机测试中的抖动减少；修正时钟对齐后，后续测试显示正常响应时序。",
        },
        teleop: {
          kicker: "07 / PICO TELEOP",
          title: "PICO 遥操作",
          copy: "我把 PICO 输入接入 A3U 遥操作流程，先在 MuJoCo 中检查动作映射与策略响应，再到真机上核对手臂、身体和行走动作。调试时同时关注动作是否对应、响应是否及时，以及机器人能否保持稳定。",
          media: "teleopHardware",
          visual: "video",
          visualLabel: "REAL HARDWARE · PICO TELEOP",
          caption: "REAL HARDWARE · PICO 操作者与 A3U 同画面",
          context: "人体输入需要经过动作映射和策略，最终形成稳定的真机响应。",
          evidence: "MuJoCo 输入检查与 A3U 真机遥操作，录像中可对照人机动作。",
          result: "输入与机器人动作能够正常对应，A3U 可完成手臂跟随、身体动作和行走响应。",
        },
      },
      outcomeTitle: "迁移结果与动作质量",
      outcomeDone: "我完成了从 G1 复现到 A3U 模型、数据和接口适配，并推进策略训练与真机验证。协作调整策略与数据后，受保护测试中的抖动减少；PICO 已能驱动手臂、身体和行走响应。响应延迟定位到时钟不同步，修正后在后续测试中未再出现。",
      outcomeOpen: "进一步提升动作质量时，我需要平衡不同动作的数据比例。加入地面动作后，大幅度动作有所改善，但部分原有动作退化；浅蹲可用，深蹲仍易失稳。到我 2026 年 9 月离开时，整体尚未达到 G1 原策略的表现，训练与数据调整仍在继续。",
      evidenceTitle: "A3U 适配与验证",
      evidenceIntro: "我分别适配 A3U 的模型、动作数据与控制接口，再进行策略训练和真机测试。通过对照仿真响应与真机动作，定位迁移后的模型、时序和控制问题。",
      a3uOpenLabel: "查看原尺寸证据图",
      a3u: {
        asset: { kicker: "02 / MODEL / URDF", title: "A3U 模型适配", copy: "我接入 A3U 的 URDF 和模型文件，核对关节顺序与初始配置，再在 MuJoCo 中检查载入结果，为动作数据和训练准备新本体。" },
        retarget: { kicker: "04 / RETARGET / DATA", title: "动作数据 retarget", copy: "我适配 PICO / SMPL 到 HHTools 的重定向流程，用 any4hdmi 检查 .npz 动作，筛选低质量结果后再用于 A3U 策略训练。" },
        diagnosis: { kicker: "06 / STABILITY DEBUG", title: "动作与响应诊断", copy: "我对照身体响应与关节目标，协作调整策略与数据以减少抖动。响应延迟定位到时钟不同步；修正时序后，后续测试未再出现该延迟。" },
        collision: { kicker: "03 / COLLISION / FOOT MODEL", title: "脚底碰撞", copy: "我用四视角叠加图核对脚底与全身碰撞体，并尝试 Capsule 脚部简化模型，单独检查接触几何对动作的影响。" },
        control: { kicker: "06 / GAIN DIAGNOSTICS", title: "控制增益", copy: "我比较不同 Kp / Kd 下的身体倾角、陀螺仪与腿部目标，以响应曲线作为调参和重新训练的依据。" },
        policy: { kicker: "05 / POLICY / SIM", title: "Policy 与仿真响应", copy: "我用 sim2real-base-sim 检查 A3U 策略的动作响应，再进行真机验证；这里保留的是单机仿真画面。" },
        teleop: { kicker: "07 / PICO TELEOP", title: "A3U 真机遥操作", copy: "我将 PICO 输入接入 A3U，在真机上检查手臂、身体和行走响应。录像中人机同框，便于对照动作是否对应。" },
      },
    },
    manipulation: {
      kicker: "04 / 中科慧灵 CASBOT · 2025.12–2026.05",
      secondaryLabel: "技术概况",
      profileLabels: { api: "控制接口", rate: "FR3 ServoJ 循环", environment: "实验环境" },
      profileValues: { environment: "真机" },
      lead: "机械臂控制这部分主要来自中科慧灵的实习。独立开发样条运动 SDK 之后，搭建 FAIRINO FR3 主从遥操作时复用了其中的插值方法。2-DoF 平台用来做重力补偿和力反馈实验，操作者能在主臂上感受到从臂接触物体时的阻力。SDK 使用五次位置插值、Rodrigues 姿态插值、Fillet / Zone 转角过渡，并按 4 ms 周期流式下发 ServoCart；主从遥操作再结合输入滤波与前瞻补偿降低关节跟踪误差。",
      motionTitle: "样条运动 SDK",
      motionIntro: "我独立开发样条运动 SDK，将五次位置插值、Rodrigues 姿态插值、转角过渡与 ServoCart 下发整合起来，并加入 IK 预检、关节连续性检查和队列节流，处理路径衔接与到点不及时造成的停顿。SDK 已用于莆田 PUMA 鞋厂机械臂。",
      teleopTitle: "FR3 主从遥操作",
      teleopIntro: "为降低实现成本，我复用样条运动 SDK 的插值方法搭建 FR3 主从遥操作，让后台采样与 125 Hz 控制循环并行。输入更新最新待处理目标，切换时接续连续轨迹；再对照原始输入、滤波、指令和实际位置，检查抖动与跟随偏差。结合滤波、在线五次插值与前瞻补偿，在受控对比中将关节跟踪 RMSE 从 5.95° 降至 1.30°。",
      forceNav: "2-DoF 力反馈",
      forceTitle: "2-DoF 力交互实验",
      forceIntro: "协助同事完成 2-DoF 主从平台的力交互与力反馈实验，工作包括重力补偿、关节跟随、接触反馈和真机调试。",
      flow: [{"title":"后台采样","detail":"与控制循环并行"},{"title":"最新目标","detail":"替换待处理姿态"},{"title":"滤波与在线插值","detail":"延续当前运动状态"},{"title":"FR3 执行","detail":"125 Hz ServoJ"}],
      graspCaption: "FR3 真机抓取",
      recordingsNote: "两段实机演示；下方信号曲线来自独立运行记录。",
      signalsNav: "滤波与跟随",
      signalsTitle: "从输入滤波到实际跟随",
      signalsIntro: "分别比较原始输入与 Kalman 输出、更新目标与连续指令，以及指令与实测关节位置。保留原始时间戳，检查平稳程度、响应延迟和跟随误差。",
      forceRoleTitle: "重力补偿与接触反馈",
      forceRole: "协助同事完成 2-DoF 主从平台上的重力补偿、关节跟随与接触力矩反馈实验，围绕操作手感和接触响应进行真机调试。",
      forceLoopTitle: "双向力交互",
      forceLoop: ["操作者输入","主臂运动","从臂跟随","接触反馈"],
      forceResultTitle: "我的工作",
      forceResult: "协助完成主从关节跟随和接触变化测试，调试运动响应、重力补偿与反馈手感。项目经历与软件归档分别表述，不把归档的上游算法作为个人原创成果。",
      complianceNav: "阻抗与导纳",
      complianceTitle: "阻抗、导纳与柔顺控制",
      complianceIntro: "搭建 FAIRINO 阻抗 / 导纳实验的可配置运行入口，并在真机上运行阻抗和导纳实验。实验接口涵盖阻抗、恒力柔顺和混合拖动。",
      controlMethodsTitle: "力与运动的两种映射",
      methods: [{"title":"阻抗 · Impedance","mapping":"运动偏差 → 力 / 力矩","copy":"用质量、阻尼和刚度描述期望接触行为，通过 FAIRINO SDK 接口配置实验。"},{"title":"导纳 · Admittance","mapping":"外力输入 → 运动参考","copy":"将外力转换为位置或速度参考，以柔顺运动响应接触。我的工作侧重运行入口与参数检查。"}],
      runnerTitle: "FAIRINO 实验入口",
      runnerModes: [{"title":"阻抗","copy":"关节 / 笛卡尔空间的质量、阻尼、刚度与运动限制。"},{"title":"恒力与柔顺","copy":"整理六维力恒力与柔顺接口，分别启动和停止控制。"},{"title":"混合拖动","copy":"整理六维力与关节阻抗混合拖动模式。"}],
      runnerEngineering: "参数校验 · 执行预览 · 返回码检查 · 退出时停止控制",
      runnerStatus: "状态：真机实验。",
      pairCaption: "主从机械臂实机记录",
      pairCopy: "双臂在真机上的跟随演示，下方另有抓取视频与轨迹对照。",
    },
    drawry: {
      kicker: "05 / 产品团队 · 2025–2026",
      name: "小绘书",
      secondaryLabel: "我的职责",
      lead: "小绘书从孩子的一幅画出发，尝试做一款可以和家长一起读故事的产品。团队把想法做成了演示原型，我主要负责功能细化和交互逻辑，也参与页面设计与演示。",
      title: "从儿童画\u200b到故事",
      intro: "我围绕孩子上传画作、家长共读故事的过程设计关键页面，明确每一步的输入、生成内容与下一步操作。原画、故事和共读记录保存在家庭空间，让一次生成能够继续被阅读和回看。",
      steps: { upload: "上传画作", understand: "理解画面", story: "生成故事", family: "家庭空间" },
      contributionTitle: "我做的部分",
      contributions: [
        { title: "产品与交互", copy: "负责功能细化与交互逻辑，将亲子使用过程拆成关键页面和操作步骤。" },
        { title: "AI 工作流与原型", copy: "梳理画面理解、故事与分镜生成的输入输出，参与 MVP 原型设计。" },
        { title: "验证与演示", copy: "参与原型演示与路演材料准备，用完整使用流程说明产品想法。" },
      ],
      videoCaption: "产品原型演示 · 已静音",
      states: {
        upload: { kicker: "01 / 上传画作", title: "上传画作", copy: "以孩子的原画作为故事的起点。", output: "上传画作" },
        understand: { kicker: "02 / 理解画面", title: "理解画面", copy: "提取人物、物体与场景，保留画面里的线索。", output: "人物 · 物体 · 场景" },
        story: { kicker: "03 / 生成故事", title: "生成故事", copy: "将画面线索组织成可共读的故事与分镜。", output: "故事 · 分镜" },
        family: { kicker: "04 / 家庭空间", title: "家庭空间", copy: "让原画、生成故事和共读记录能够一起回看。", output: "画作 · 故事 · 共读记录" },
      },
    },
  };

  const en = {
    skip: "Skip to content",
    pageTitle: "Yangyi Guo 郭阳溢 (Gabric) | Robotics & Embodied AI",
    metaDescription: "Yangyi Guo (郭阳溢, Guo Yangyi, Gabric), NUS robotics master's student: motion control, teleoperation, humanoid deployment, egocentric data. Internships May–Aug 2027.",
    identity: { aliases: "Also written as Guo Yangyi or guoyangyi · known online as Gabric" },
    a11y: { brand: "Yangyi Guo home", primaryNav: "Primary navigation", projectMenu: "Project menu", projectNavigation: "Project navigation", projectDetail: "Project detail", rp0Media: "RPO event photos", calibrationChecks: "Calibration checks" },
    pages: {
      title: "Profile and projects", about: "About Yangyi Guo · 郭阳溢",
      humanoid: "Humanoid robot deployment", teleoperation: "Robot teleoperation and motion control", egocentric: "Egocentric multimodal data capture",
    },
    footerTop: "Back to top ↑",
    header: { status: "NOW · RESEARCH INTERN @ EIT NINGBO" },
    nav: { work: "Projects", path: "Path", news: "News", tech: "Tech", contact: "Contact", resume: "Resume", menu: "Menu" },
    menu: { label: "PROJECTS" },
    hero: {
      kicker: "Yangyi Guo · 郭阳溢 · Gabric",
      titleText: "Yangyi Guo · 郭阳溢",
      title: "<span class=\"title-line title-line--greeting\"><span>Hi,</span></span><span class=\"title-line title-line--identity\"><span>I'm Yangyi.</span></span>",
      deck: "I've been building robots since my undergrad. I started with mechanisms, embedded systems and vision, and moved on to arm control, humanoids and multimodal data. I'm now a research intern in Prof. Wentao Zhu's group at Eastern Institute of Technology, Ningbo. Before that, at NUS LV Lab, I handled system integration for OmniEgo, a wearable egocentric capture system. I like testing on real robots. They find the problems simulation is too polite to mention.",
      deckHtml: "<span class=\"hero-deck-line\">I've been building robots since my undergrad.</span><span class=\"hero-deck-line\">I started with mechanisms, embedded systems and vision, and moved on to arm control, humanoids and multimodal data.</span><span class=\"hero-deck-line\">I'm now a research intern in Prof. Wentao Zhu's group at Eastern Institute of Technology, Ningbo.</span><span class=\"hero-deck-line\">Before that, at NUS LV Lab, I handled system integration for OmniEgo, a wearable egocentric capture system.</span><span class=\"hero-deck-line\">I like testing on real robots. They find the problems simulation is too polite to mention.</span>",
      deckSecond: "",
      deckThird: "",
      primary: "View projects", secondary: "Current work", scroll: "SCROLL",
      tags: ["Humanoid", "Teleoperation", "Robot Learning", "Multimodal Data"],
    },
    news: {
      title: "News",
      items: [
        "2026.11–present, I have been a research intern in <a href=\"https://wentao.live/\" target=\"_blank\" rel=\"noopener noreferrer\">Prof. Wentao Zhu's group</a> at Eastern Institute of Technology, Ningbo.",
        "NUS EE5062 Autonomous Systems team project, which I led: tactile grasping, transfer and placement with a KUKA arm and a Sharpa hand in MuJoCo, with a 4.16 mm XY placement error in a single-seed run on the reused YCB-can scene; <a href=\"https://github.com/yangyi-guo/ee5062-kuka-sharpa\" target=\"_blank\" rel=\"noopener noreferrer\">code on GitHub</a>.",
        "Joined NUS LV Robotics Lab (through Nov 2026) to handle system integration for the OmniEgo egocentric capture rig.",
        "Joined Tsinghua AIR and RoboParty Lab as an algorithm engineer under Prof. Hao Zhao, working on motion data and policies for G1 / A3U humanoids.",
        "Named a <a href=\"https://yt.cau.edu.cn/art/2026/4/20/art_39602_1108417.html\" target=\"_blank\" rel=\"noopener noreferrer\">2026 May Fourth Youth Exemplar</a> at China Agricultural University's Yantai Institute.",
        "Joined CASBOT as a robotics algorithm intern, where my FR3 leader–follower teleoperation cut joint-tracking RMSE from 5.95° to 1.30° in controlled comparisons.",
        "1st Prize, Robotics &amp; Algorithm Competition.",
      ],
      rp0: "At DDC 2026 our team assembled RPO, an open-source humanoid, from parts in 36 hours. I trained and deployed its motion-tracking policy, a Nailong belly laugh.",
      rp0Interview: "Interview (Chinese, WeChat Channels) ↗",
    },
      projects: {
        title: "Projects",
      intro: "The projects where I've learned the most by building, testing and explaining robot behaviour.",
      egoSubtitle: "Wearable egocentric multimodal capture",
      egoCopy: "Six sensing layers on one body: head RealSense and dual wrist D405 RGB-D, three Vive Trackers and a Quest 3S for pose, data gloves and sEMG, a 16-mic MEMS ring array, and palm pressure with Hall-effect touch. Each device clock maps to the host's monotonic clock through t = a·d + b, with dropout-tolerant recording and split power, designed for 4-hour sessions.",


      open: "Open project",
      humanoid: "EgoHumanoid · MimicLite · G1 / A3U",
      humanoidCopy: "I resampled PICO / SMPL motion and RGB onto one timeline, stored it as HDF5 and replayed it in MuJoCo on a G1 model with a Fourier five-finger hand to check frames and joint mapping. I reproduced the open-source G1 deployment chain with sim2sim, onboard Orin inference and a ZMQ bridge. I then moved the chain to 31-DoF A3U, adapted URDF / MJCF and the position-control interface, retargeted motion with HHTools and trained a PPO motion-tracking policy for hardware. Standing and complex motions were still being tuned when I left.",
      manipulation: "Servo motion · teleoperation · force feedback",
      manipulationCopy: "I independently built a spline-motion SDK: quintic position interpolation, Rodrigues orientation interpolation, Fillet / Zone corner blending, and ServoCart targets streamed every 4 ms. It was used on a PUMA footwear line in Putian. I then reused the interpolation for FAIRINO FR3 leader–follower teleoperation, adding input filtering and look-ahead compensation to cut joint-tracking error, and assisted a colleague with 2-DoF force-feedback experiments.",
      drawry: "An AI story product built from children's drawings",
      drawryCopy: "On the Drawry team, I refined features and interactions and helped design the prototype. My focus was connecting children's drawings, AI-generated stories and shared family reading.",
    },
    path: {
      title: "How I got here",
      profileLink: "China Agricultural University · 郭阳溢 profile",
      intro: "My undergraduate logistics robot got me hooked on building across disciplines. I connected mechanics, embedded control and vision, then moved into field deployment, robot-arm control and hardware experiments. Whole-body VLA and humanoid work followed in 2026. At NUS, those interests met in egocentric multimodal capture, and since November 2026 I've been doing research at EIT Ningbo.",
      originKicker: "UNDERGRADUATE THESIS · REAL HARDWARE",
      originCaption: "Logistics robot: target detection, transport, fixed-point placement and return",
      items: [
        { title: "My first complete robot", copy: "For my undergraduate thesis, I built the mechanism and connected STM32 control with Raspberry Pi / OpenCV vision, bringing detection, transport, placement and return into one working robot." },
        { title: "Vision in the field", copy: "I prepared data, trained and optimized YOLOv11, and deployed it to an edge device for aerial Asian-elephant detection. Testing real video streams and joining field validation brought compute limits and changing camera conditions into my model-development work." },
        { title: "Robot arms and force", copy: "At CASBOT (Zhongke Huiling), I built a spline-motion SDK and FAIRINO FR3 teleoperation. I assisted a colleague with force-feedback experiments and built an impedance/admittance experiment runner, then ran impedance and admittance experiments on the real arm. I tested timing, filtering, coordinate transforms and dynamics compensation on hardware." },
        { title: "Whole‑body data and humanoids", copy: "For Whole-body VLA / WAM, I implemented PICO, SMPL and RGB synchronization, organized HDF5 data and checked motion replay. EgoHumanoid and MimicLite took me further into five-finger models, G1 deployment and A3U adaptation." },
        { title: "OmniEgo: egocentric multimodal capture", copy: "At NUS, I handled system integration for OmniEgo, a wearable rig with head and wrist depth cameras, Vive Trackers, a Quest, data gloves, sEMG, a 16-mic array and pressure sensing. With that many devices, the hard part moved from getting each one to record to keeping every stream on one clock, recovering from dropouts and powering a four-hour session." },
        { title: "Research at EIT Ningbo", copy: "Since November 2026, I have been a research intern in Prof. Wentao Zhu's group at EIT Ningbo, working on robot-use agents: LLM agents that operate robots. I evaluate agent-harness designs on 8 simulated manipulation tasks and compare success rate, token use and run time." },
      ],
    },
    academic: {
      identity: "NUS master's student · Robotics and Automation · Open to internships, May–Aug 2027",
      degreeLabel: "Degree",
      degree: "NUS · Master's student · 2026–2028",
      programmeLabel: "Programme",
      programme: "Smart Industries and Digital Transformation",
      trackLabel: "Track",
      track: "Robotics and Automation",
    },
    tech: {
      title: "Tools I work with",
      groups: [
        { title: "Robotics & control", copy: "I implement trajectory interpolation, real-time command streaming and input filtering. I assist a colleague with force-feedback experiments and test continuity and response on hardware." },
        { title: "Human data & motion", copy: "I align sensor streams, prepare human-to-robot motion mappings and use synchronized replay to find dropped frames, pose jumps and data-quality issues." },
        { title: "Simulation & hardware", copy: "I integrate robot models and device interfaces, check motions in simulation and use hardware response to investigate model, timing and control errors." },
      ],
    },
    contact: {
      avail: "Available for a full-time internship, May–Aug 2027",
      title: "Let’s talk robots.",
      copy: "I'd love to meet people working on robot control, humanoids and human demonstrations. Email me to swap ideas about a hardware problem, talk about data capture, or discuss research collaborations and internships.",
      interests: "Outside my current work, I've been reading about world models, and about Robot Use Agents and the harnesses that let them operate real robots. Happy to chat.",
    },
    snapshot: {"role":"My role","result":"Completed work","status":"Status when I left","humanoid":{"role":"Data synchronization and replay, G1 deployment reproduction, and A3U model and interface adaptation.","result":"G1 deployment and A3U teleoperation verified on real hardware.","status":"Follow-up tests showed normal timing after clock alignment; complex motions still needed refinement when I left in September 2026."},"manipulation":{"role":"Built the spline-motion SDK independently; set up FAIRINO FR3 leader–follower teleoperation.","result":"SDK used on a PUMA footwear line in Putian; the follower arm tracked the leader on real hardware.","status":"Motion control and teleoperation were recorded on real hardware; FAIRINO impedance/admittance experiments ran on the real arm."}},
    project: { back: "All projects", next: "Next project" },
    home: {
      "hero": {
        "ctaPath": "Follow my path",
        "interests": { "label": "Research interests", "items": ["Humanoid", "Teleoperation", "Robot Learning", "Multimodal Data"] },
        "links": {
          "label": "Email and profiles",
          "email": "Email"
        }
      },
      "path": {
        "open": "Open project",
        "hint": "Scroll, or pick a stage",
        "navLabel": "Path stages",
        "next": "Next",
        "toProjects": "Next: projects",
        "resume": "Resume entry",
        "lab": "Group page",
        "stops": [
          {
            "short": "First robot",
            "org": "North China Institute of Science & Technology · Undergraduate thesis",
            "metric": "Outstanding Graduation Project · 2024",
            "place": "NCIST",
            "value": "Outstanding thesis",
            "label": "undergraduate thesis · logistics robot",
            "fact": "For my undergraduate thesis, I built the mechanism and connected STM32 control with Raspberry Pi / OpenCV vision, bringing detection, transport, placement and return into one working robot.",
            "quote": "It was the first time I was responsible for a whole robot running, and it taught me to care about the interfaces between modules and about debugging.",
            "toc": "Outstanding thesis · 2024",
            "kind": "2024",
            "note": ""
          },
          {
            "short": "Field vision",
            "org": "China Tower · UAV Asian-elephant detection",
            "metric": "−85% false positives after hard-example mining",
            "place": "China Tower",
            "value": "−85%",
            "label": "false positives after hard-example mining",
            "fact": "I prepared data, trained and optimized YOLOv11, and deployed it to an edge device for aerial Asian-elephant detection.",
            "quote": "Testing real video streams and joining field validation brought compute limits and changing camera conditions into my model-development work.",
            "toc": "−85% false positives",
            "kind": "edge device",
            "note": ""
          },
          {
            "short": "Arms & force",
            "org": "CASBOT (Zhongke Huiling) · Robotics algorithm intern",
            "metric": "Joint-tracking RMSE 5.95° → 1.30°",
            "place": "CASBOT",
            "value": "5.95° → 1.30°",
            "label": "joint-tracking RMSE with filtering, online quintic interpolation and look-ahead compensation (controlled comparison)",
            "fact": "At CASBOT (Zhongke Huiling), I built a spline-motion SDK and FAIRINO FR3 teleoperation. I assisted a colleague with force-feedback experiments and built an impedance/admittance experiment runner.",
            "quote": "Pauses, jitter and contact responses on real hardware taught me to think about control timing, filtering, coordinate transforms, dynamics compensation and safety together.",
            "toc": "RMSE 5.95° → 1.30°",
            "kind": "controlled comparison",
            "note": "The plot shows one raw run; the number comes from a controlled comparison."
          },
          {
            "short": "Humanoids",
            "org": "Tsinghua AIR & RoboParty Lab (Prof. Hao Zhao) · Algorithm engineer",
            "metric": "~300 raw episodes · 50 Hz training timeline",
            "place": "Tsinghua AIR",
            "value": "~300",
            "label": "episodes synchronized to a 50 Hz training timeline",
            "fact": "For Whole-body VLA / WAM, I implemented PICO, SMPL and RGB synchronization, organized HDF5 data and checked motion replay.",
            "quote": "EgoHumanoid and MimicLite took me further into five-finger models, G1 deployment and A3U adaptation.",
            "toc": "~300 episodes · 50 Hz",
            "kind": "data",
            "note": ""
          },
          {
            "short": "Wearable capture",
            "org": "NUS LV Robotics Lab",
            "metric": "3 depth cameras · 3 trackers · 16-mic array",
            "place": "NUS",
            "value": "t = a·d + b",
            "label": "each device timestamp mapped to the host's monotonic clock",
            "fact": "At NUS, I handled system integration for OmniEgo, a wearable rig with head and wrist depth cameras, Vive Trackers, a Quest, data gloves, sEMG, a 16-mic array and pressure sensing.",
            "quote": "With that many devices, the work was bringing each stream onto one clock, recovering from dropouts and powering a four-hour session.",
            "toc": "One clock · t = a·d + b",
            "kind": "shared time base",
            "note": ""
          },
          {
            "short": "Research",
            "org": "Eastern Institute of Technology, Ningbo · Research intern",
            "period": "2026.11–present",
            "nowLabel": "NOW",
            "present": "present",
            "metric": "2026.11–present · Robot-use agents",
            "place": "EIT Ningbo",
            "value": "8 tasks × 10 trials",
            "label": "",
            "toc": "Robot-use agents",
            "kind": "ongoing",
            "note": ""
          }
        ],
        "panes": {
          "s1clip": "Undergraduate thesis robot",
          "s1stills": "Same run",
          "s1steps": [
            "Detection",
            "Transport",
            "Placement",
            "Return"
          ],
          "s2": "Workflow illustration",
          "s2flow": [
            "Prepare data",
            "Train and optimize YOLOv11",
            "Deploy to an edge device",
            "Real video streams and field tests"
          ],
            "s2loop": "Hard-example mining · −85% false positives",
          "s3plot": "Hardware recording · J2 · 125 Hz",
          "s3clip": "FAIRINO FR3 · leader–⁠follower teleoperation",
          "s3sync": "One recorded run; separate from the video",
          "s3syncUp": "One recorded run; separate from the video above",
          "s3legend": [
            "Command",
            "Measured",
            "Command − measured"
          ],
          "s3alt": "One FR3 leader–follower hardware recording: J2 command and measured position, and their difference",
          "s4zed": "First-person ZED view",
          "s4sim": "MuJoCo · G1 + five-finger hand",
          "s4alt": "Left: the wearer's first-person ZED view; right: the same motion replayed on G1 with a five-finger hand in MuJoCo",
          "s5": "Six sensing layers, each on its own clock",
          "s5lanes": [
            {
              "n": "Depth cameras",
              "s": "head / wrist"
            },
            {
              "n": "Vive Trackers",
              "s": "body pose"
            },
            {
              "n": "Quest",
              "s": "headset"
            },
            {
              "n": "Data gloves",
              "s": "+ sEMG"
            },
            {
              "n": "16-mic array",
              "s": ""
            },
            {
              "n": "Pressure sensing",
              "s": ""
            }
          ],
          "s5role": "System integration",
          "s5alt": "Illustration: six sensing layers, each sampling on its own clock, above one shared host clock",
          "s6now": "STATUS · ONGOING",
          "s6where": "Prof. Wentao Zhu's group",
          "s6inst": "Eastern Institute of Technology, Ningbo",
          "s5instant": "one instant",
          "hostNow": "HOST CLOCK · NOW",
          "deviceTime": "device time",
          "mappedHost": "mapped → host",
          "s6strip": "The six stages so far",
          "s1alt": "The undergraduate-thesis logistics robot running on hardware",
          "s3clipAlt": "FAIRINO FR3 follower arm grasping under leader–follower teleoperation"
        },
        "nextStop": "Full-time internship, May–Aug 2027",
        "nextWhat": "Full-time internship",
        "skip": "Skip to projects",
        "today": "Today",
          "nowLabel": "NOW",
          "present": "present",
        "contact": "Email me",
        "contactMe": "Contact me",
        "ended": "Ended"
      },
      "projects": {
        "kicker": "NEWEST FIRST · 2025–2026",
        "hook": {
          "rp0": "Thirty-six hours, a box of parts, and a humanoid that learned to laugh like Nailong. I trained and deployed its motion-tracking policy (Nailong belly-laugh).",
          "egocentric": "Six sensing layers, one human, and a dozen clocks that all have to agree on what time it is.",
          "humanoid": "Teaching robots to move like people, then inspecting each transfer stage.",
          "manipulation": "From factory-floor splines to a leader arm that drives a real FR3.",
          "drawry": "Kids draw the characters. The AI writes them a story."
        },
        "rp0": {
          "kicker": "2026.12.05–07 · DDC 2026 · RoboParty creator camp",
          "title": "Building the open-source RPO humanoid",
          "parts": "parts to walking",
          "policy": "policy",
          "height": "tall",
          "cta": "See how it came together →",
          "altTorso": "Yangyi holding the assembled RPO torso",
          "altGantry": "RPO on a safety gantry",
          "altWalk": "RPO walking on the floor",
          "altTrain": "Yangyi training and deploying the motion-tracking policy on a laptop"
        },
        "meta": {
          "egocentric": "NUS LV Robotics Lab · 2026.08–11",
          "humanoid": "Tsinghua AIR & RoboParty Lab · 2026.05–09",
          "manipulation": "CASBOT (Zhongke Huiling) · 2025.12–2026.05",
          "drawry": "Product team · 2025–2026"
        },
        "facts": {
          "egocentric": [
            "sensing layers on one body, from vision to touch",
            "MEMS mics in the head-mounted ring array",
            "designed for one continuous 4-hour recording session"
          ],
          "humanoid": [
            "raw episodes synced to a 50 Hz training timeline",
            "A3U (A3Ultra) adapted for MimicLite PPO tracking",
            "three-finger hand replaced by a Fourier five-finger model"
          ],
          "manipulation": [
            "one ServoCart target every 4 ms",
            "FAIRINO FR3 leader–follower teleoperation loop",
            "joint-tracking RMSE, controlled comparison"
          ]
        },
        "legendLabel": "What the media labels mean",
        "status": {
          "ended": "Ended",
          "prototype": "Prototype"
        },
        "open": "Open project",
        "openLabel": {
          "rp0": "See how it came together: RPO",
          "egocentric": "Open project: OmniEgo",
          "humanoid": "Open project: Humanoid",
          "manipulation": "Open project: Manipulation & Control",
          "drawry": "Open project: Drawry"
        },
        "pv": {
          "egocentric": "MuJoCo digital twin",
          "humanoid": "G1 + five-finger hand",
          "manipulation": "PUMA footwear line, Putian",
          "drawing": "Child's drawing",
          "story": "Prototype · story frame",
          "humanoidReal": "G1 deployment on hardware"
        },
        "mediaChip": {
          "manipulation": "REAL · PUMA factory line"
        },
        "tryChip": {
          "hands": "TRY IT",
          "browse": "BROWSE"
        },
        "figLabel": {
          "humanoid": "A3U simulation diagnostics",
          "manipulation": "Planner output from a simulated path"
        },
        "fig": {
          "egoHead": "Device timestamps land on the host clock",
          "egoBody": "Every device clock drifts, and transport adds jitter. Each timestamp is mapped to the host clock with its device and receive times retained.",
          "clockAria": "Illustration: device clock ticks mapped onto the host clock",
          "clockMode": "Time base",
          "humanoid": "Response latency was traced to clock misalignment; follow-up tests showed normal timing after the correction.",
          "a3uMode": "Diagnostic plot",
          "a3uCond": "Conditions",
          "a3uGain": "Gains",
          "a3uAltCond": "Root-tilt panel of the A3U simulation diagnostics, condition comparison: root tilt over 8 s of simulation for seven conditions. The link opens all four panels.",
          "a3uAltGain": "Root-tilt panel of the A3U simulation diagnostics, gain comparison: root tilt over 8 s of simulation for three gain settings. The link opens all four panels.",
          "a3uOpen": "Open all four panels in a new tab",
          "motionAria": "Quintic, Fillet and Zone paths through five waypoints, with speed along the path",
          "modeLabel": "Corner blending",
          "radius": "Corner radius",
          "points": "points",
          "quintic": "Quintic",
          "waypoints": "Waypoints",
          "speed": "Speed along path"
          ,"timelineLabel": "CAPTURE TIMELINE"
          ,"retargetLabel": "RETARGETING VIEW"
          ,"timelineAria": "Illustration: six sensing streams aligned on the host clock; sEMG and touch respond together at each grasp"
          ,"timelineCaption": "Illustrative: six streams aligned on the host clock; sEMG and touch respond together at each grasp"
          ,"clockCaption": "Illustration: five streams aligned to the host clock."
          ,"retargetAria": "Illustration: one SMPL motion retargeted to G1 and A3U; tracking error rises where a joint hits its limit"
          ,"retargetCaption": "Illustrative: one SMPL motion retargeted to G1 and A3U; tracking error rises where a joint hits its limit"
          ,"retarget": {
            "simChip": "SIM · A3U policy",
            "realChip": "REAL · A3U hardware",
            "caption": "The same A3U tracking pipeline, in sim on the left and on hardware on the right."
          }
        },
        "figLink": {
          "egocentric": "Read the chapter",
          "humanoid": "See how I debugged A3U stability",
          "manipulation": "Drag the radius yourself in the project"
        },
        "role": {
          "egocentric": "I handled system integration and designed the hardware architecture: device bring-up, time sync and recording, plus the shared time base, fault-tolerant recording and power budget."
        },
        "factNotes": {
          "egocentric": [
            "",
            "When I left, 15 channels worked and 1 was damaged"
          ],
          "manipulation": [
            "Planner command period",
            "",
            ""
          ]
        },
        "chaptersLabel": "Chapters inside the project",
        "try": {
          "egoTime": "Toggle device clock → host clock",
          "egoReplay": "Scrub the three-view replay",
        "a3u": "Prep pose: fine in sim, jitter on hardware",
          "motion": "Drag the Fillet / Zone radius",
          "teleop": "Replay the recorded signals",
          "drawry": "Step through one drawing's four states"
        },
        "xref": "see Path 03",
        "xrefLabel": "Joint-tracking RMSE 5.95° → 1.30°: see Path 03",
        "xrefEgocentric": "Wearable capture",
        "xrefHumanoid": "Humanoids",
        "xrefLabelEgocentric": "See Path 05",
        "xrefLabelHumanoid": "See Path 04"
      },
      "chips": {
        "real": "Filmed on hardware",
        "sim": "Simulation",
        "data": "My recordings or planner output",
        "sch": "Not measured"
      },
      "news": {
        "types": {
          "now": "NOW",
          "event": "Event",
          "course": "Course project",
          "honor": "Honor",
          "award": "Award"
        }
      },
      "contact": {
        "loopLabel": "Undergraduate logistics robot · real hardware",
        "loopCaption": "Undergraduate logistics robot deployment loop on real hardware.",
        "linksLabel": "Profiles",
        "pagesLabel": "Topic pages"
      }
    },
    rp0: {
      "kicker": "01 / DDC 2026 · RoboParty creator camp · 2026.12.05–07",
      "title": "Building the open-source RPO humanoid",
      "lead": "At DDC 2026, the D-Robotics Developer Conference (Shanghai Zhangjiang Science Hall, 5–7 Dec 2026), I joined RoboParty's creator camp and helped assemble Roboto Origin (RPO), a fully open-source biped about 1.25 m tall, from a box of parts in 36 hours. I trained and deployed its motion-tracking policy (Nailong belly-laugh).",
      "stepsTitle": "From parts to walking",
      "stepsIntro": "Four steps, from frame assembly to a walk on the floor.",
      "provenance": "Event photos · DDC 2026",
      "steps": [
        { "title": "Build", "copy": "Frame, joint actuator modules, wiring harness, battery and controller, all assembled by the team." },
        { "title": "Calibrate", "copy": "Checked every joint's motor ID, direction and zero offset, and the IMU, before power-up." },
        { "title": "Train", "copy": "I trained a motion-tracking policy with the official roboparty_train stack (Isaac Lab + RSL-RL) so RPO could reproduce a \"Nailong belly-laugh\" reference motion, checked it sim2sim, exported it to ONNX and deployed it on the robot through ROS 2." },
        { "title": "Deploy", "copy": "Deployed through the ROS 2 framework: first standing on a safety gantry, then walking on the floor." }
      ],
      "calibrateChecks": ["motor ID", "direction", "zero offset", "IMU"],
      "takeawayTitle": "What I took away",
      "takeaway": "Most of the 36 hours went into building and calibrating. We checked every joint's motor ID, direction and zero offset by hand before we let the robot laugh.",
      "interview": "On-site interview (Chinese, WeChat Channels) ↗"
    },
    ego: {
      "kicker": "02 / NUS LV Robotics Lab · 2026.08–11",
      "lead": "OmniEgo is a wearable rig that records what a person sees, hears, does and feels (first-person RGB-D, hand and body motion, muscle activity, touch and audio) so the streams can be used together for robot learning. The rig combines head RealSense and dual wrist D405 RGB-D, three Vive Trackers and a Quest 3S for pose, data gloves and sEMG, a 16-mic MEMS ring array, and palm pressure with Hall-effect touch. Each device clock maps to the host's monotonic clock through t = a·d + b, with dropout-tolerant recording and split power designed for 4-hour sessions.",
      "leadSecond": "I handled system integration: bringing devices up, planning the shared time base and sync checks, fault-tolerant recording and power for 4-hour sessions.",
      "secondaryLabel": "My role",
      "focusItems": [
        "Sensor integration",
        "Time synchronization",
        "Recording & QC",
        "Power planning"
      ],
      "rig": {
        "title": "Six sensing layers on one body",
        "intro": "V1.2 kept the original device set and planned for what long recordings need: time calibration, fault-tolerant recording and split power.",
        "layers": [
          {
            "name": "Vision",
            "copy": "First-person view plus close-range depth at both wrists, over USB 3."
          },
          {
            "name": "Body tracking",
            "copy": "6-DoF poses for left wrist, right wrist and chest. Each wrist D405 is rigidly mounted to the tracker on the same arm."
          },
          {
            "name": "Head & interaction",
            "copy": "Head pose, interaction events and app logs, exported over USB or Wi-Fi."
          },
          {
            "name": "Hands & physiology",
            "copy": "Muscle activity, hand pose and facial signals, each through its vendor receiver and SDK."
          },
          {
            "name": "Audio",
            "copy": "Mounted above the head. When I left, 15 channels worked and 1 was damaged; it needed repair or masking before array calibration."
          },
          {
            "name": "Touch & deformation",
            "copy": "Grip pressure and forearm muscle deformation through signal conditioning, an ADC and an MCU."
          }
        ],
        "explored": "Also sourced for evaluation: a bHaptics TactGlove (haptic feedback), a TGAM EEG module and a 6-channel MOX e-nose.",
        "simCaption": "MuJoCo digital twin, for illustration: each sensor is colored to match its layer in the list. The insets show the simulated head RealSense view in RGB and depth."
      },
      "arch": {
        "title": "Sensors → adapters → one capture host",
        "intro": "Data and status flow left to right into an x86 capture host (32 GB RAM). Independent capture processes run RealSense SDK 2.0, SteamVR and vendor adapters under one session, alongside a unified time service, fault-tolerant recording and a 4 TB NVMe SSD.",
        "caption": "Hardware architecture V1.2, an engineering proposal from September 2026, redrawn from V1.1. Every link shows the planned design, with measurements pending.",
        "open": "Open full size"
      },
      "time": {
        "title": "Keep every stream on one clock",
        "why": "Why",
        "whyCopy": "Every device clock drifts, and transport adds jitter. Each device timestamp is mapped to the host clock, with device and receive times retained.",
        "how": "How",
        "howCopy": "Map each device timestamp d to the host's monotonic clock with t = a·d + b, where a corrects drift and b corrects offset. Keep raw device time, receive time and any counters, re-estimate after reconnects, and flag fields missing from an SDK.",
        "check": "Check",
        "checkCopy": "A sync-event generator gives every stream a shared mark: an LED for cameras, a sound for mics, an electrical edge for wired inputs. Then measure residuals, drift, dropped frames and jumps after reconnects.",
        "note": "The D405 has no external sync pin. Its frames are aligned by timestamp after capture, and exposure times can still differ slightly.",
        "demoLabel": "ILLUSTRATION",
        "raw": "Device time",
        "mapped": "Mapped to host",
        "host": "Host clock",
        "device": "Device clock",
        "rawReadout": "offset ≈ 60 ms · drift ≈ 800 ppm",
        "mappedReadout": "residual ≈ 0 after fitting a and b",
        "demoNote": "Illustrative numbers; measurements are pending.",
        "sensorDepth": "Depth camera",
        "sensorVive": "Vive Tracker",
        "sensorQuest": "Quest",
        "sensorGlove": "Data glove + sEMG",
        "sensorPressure": "Pressure sensing"
      },
      "power": {
        "title": "Designed to run for four hours",
        "items": [
          {
            "title": "Battery sizing",
            "copy": "Capacity (Wh) ≥ average power × 4 h ÷ efficiency × margin (for example 1.25), checked against peak current, usable capacity and temperature rise, with a BMS, fuses and current limits on each branch."
          },
          {
            "title": "Split power",
            "copy": "P1 host and internal SSD · P2 USB peripherals and ADC · P3 Quest · P4 optional haptics. Each branch has independent protection, so the other branches continue through a local fault or noise event."
          },
          {
            "title": "Fault-tolerant recording",
            "copy": "Buffered, segmented writes with checksums, dropout alarms and gap markers. The remaining streams continue during a single-stream fault, and a session manifest keeps device config, calibration, sync residuals and the anomaly log."
          },
          {
            "title": "Validation order",
            "copy": "Single-device ports and power → full chain on a test bench for 4 h or more → worn motion, occlusion and wireless coexistence → replay checks of sync error and data completeness."
          }
        ]
      },
      "status": {
        "title": "Where I left it",
        "copy": "I moved to a research internship at EIT Ningbo in November 2026, while V1.2 was still being validated. This page records the design and integration work completed before the move. Benchmark results are pending."
      }
    },
    humanoid: {
      kicker: "03 / Tsinghua AIR & RoboParty Lab · 2026.05–09",
      secondaryLabel: "My work",
      streamNotes: ["Human data, sync + replay", "Open-source deployment + adaptation"],
      lead: "Getting human motion to work on different bodies draws me to humanoids. I built EgoHumanoid's data capture, sync and replay, reproduced open-source MimicLite on G1, and adapted the model, data and interfaces of A3U (A3Ultra) for training and hardware tests. I resampled PICO / SMPL motion and RGB onto one timeline, stored it as HDF5 and replayed it in MuJoCo on a G1 model with a Fourier five-finger hand, then reproduced sim2sim, onboard Orin inference and ZMQ bridge deployment. On A3U I adapted URDF / MJCF, the position-control interface and HHTools retargeting, and trained a PPO motion-tracking policy for hardware.",
      egoTitle: "Synchronization and robot replay",
      egoIntro: "I aligned RGB and SMPL through resampling, interpolation and dropped-frame handling, connecting HDF5 / SVO2 records with G1 replay. I replaced the old three-finger hand with a Fourier five-finger model and used synchronized replay to check coordinate frames, joint mappings and pose jumps.",
      facts: [
        { label: "INPUT", value: "PICO + ZED Mini RGB-D" },
        { label: "RECORD", value: "HDF5 + SVO2" },
        { label: "ALIGNMENT", value: "60 Hz RGB + 100 Hz SMPL → 50 Hz" },
        { label: "REPLAY", value: "G1 + Fourier five-finger" },
      ],
      mimicTitle: "From G1 to A3U",
      mimicIntro: "I first reproduced open-source MimicLite's G1 deployment, including sim2sim, Orin inference and communication. Moving to A3U meant adapting joint order, control interfaces and motion data. The harder work was investigating body differences through collision models, response plots, gain tuning and hardware validation.",
      syncSource: "The three views come from one replay chain; changing focus keeps the shared timeline intact.",
      stageMeta: { context: "CHALLENGE", evidence: "MY APPROACH", result: "RESULT" },
      g1SummaryLabel: "G1",
      g1Title: "G1 deployment and hardware validation",
      g1Copy: "Starting from open-source MimicLite, I reproduced G1 deployment, set up Orin inference and tested inline and ZMQ + bridge communication. I checked walk, jump and fight/sports reference motions on hardware to verify the full deployment.",
      g1MediaLabel: "MIMICLITE · UNITREE G1",
      g1MediaCaption: "REAL-HARDWARE TASK · RUBBISH DISPOSAL",
      g1OnCamera: "ON CAMERA: YANGYI GUO",
      g1MotionsLabel: "REFERENCE MOTIONS",
      a3uCaseLabel: "A3U",
      a3uSteps: [
        { kicker: "01 / ROBOT MODEL", title: "A3U model adaptation", copy: "I integrated A3U's existing URDF, checked joint definitions and ordering, and adapted the initial configuration and position-control interface before moving on to retargeting and deployment." },
        { kicker: "02 / RETARGET", title: "A3U motion retarget", copy: "When G1 motions lost quality on A3U, I adapted the HHTools retargeting flow, inspected the outputs with any4hdmi and filtered low-quality motions before using them for training." },
        { kicker: "03 / TRAINING", title: "A3U policy training", copy: "I trained on the prepared A3U motions, checked the policy in sim2sim and deployed it to hardware. The first version could walk, but standing and complex motions still needed better data balance and training settings." },
        { kicker: "04 / REAL ROBOT", title: "Hardware stability debugging", copy: "I investigated foot collision, response timing and control gains, and collaborated on policy/data revisions reducing jitter in guarded hardware tests. I traced response latency to clock misalignment and corrected timing; follow-up tests no longer showed the delay." },
        { kicker: "05 / PICO TELEOP", title: "PICO teleoperation", copy: "I checked PICO input and policy response in MuJoCo before connecting A3U hardware, then tested arm, body and walking responses for motion correspondence, timing and stability." },
      ],
      a3uStageOrder: ["deployment", "model", "collision", "retarget", "policy", "stability", "teleop"],
      a3uStageLabels: {
        deployment: "G1 / DEPLOYMENT",
        model: "MODEL / URDF",
        collision: "COLLISION / FOOT MODEL",
        retarget: "RETARGET / DATA",
        policy: "POLICY / SIM",
        stability: "STABILITY DEBUG",
        teleop: "PICO TELEOP",
      },
      a3uStages: {
        deployment: {
          kicker: "01 / G1 / DEPLOYMENT",
          title: "Deployment path on G1",
          copy: "I reproduced the open-source MimicLite deployment on G1: computer-side sim2sim, onboard Orin inference, and inline and ZMQ + bridge communication. I verified each connection with reference motions on hardware, bringing the model, inference environment and robot interface together.",
          media: "deployment",
          visual: "video",
          visualLabel: "SIM2SIM → ORIN → REAL G1",
          caption: "REAL HARDWARE · G1 MOTION REPLAY",
          context: "Move a validated policy from the computer to onboard inference and real-robot communication.",
          evidence: "Set up Orin inference and tested inline and ZMQ + bridge communication.",
          result: "Completed onboard deployment and checked walk, jump and fight/sports reference motions on G1.",
        },
        model: {
          kicker: "02 / MODEL / URDF",
          title: "A3U model and interface",
          copy: "I integrated A3U's existing URDF and model files, checking joint order, initial poses and action dimensions. I adapted deployment to its primarily position-driven hardware SDK, verifying command mappings before training.",
          media: "asset",
          visual: "image",
          visualLabel: "MUJOCO MODEL",
          context: "A3U uses different joint definitions, model files and hardware interfaces from G1.",
          evidence: "Integrated URDF / MJCF, verified joint order and initial state, and adapted the position interface.",
          result: "Prepared the A3U model and interface for retargeting, training and policy validation.",
        },
        collision: {
          kicker: "03 / COLLISION / FOOT MODEL",
          title: "Foot and collision bodies",
          copy: "While investigating A3U's standing oscillation, I inspected the position and extent of its foot and body collision geometry, and tried a simplified capsule foot model. I compared geometry, Kp / Kd and action delay in separate checks to distinguish model, control and timing effects.",
          media: "collision",
          visual: "image",
          visualLabel: "COLLISION OVERLAY",
          context: "Foot contact and collision geometry affect standing and landing directly.",
          evidence: "Inspected four-view collision overlays and compared the simplified foot model.",
          result: "Verified collision positions and extents. Their contribution to hardware stability still needed to be assessed alongside control settings.",
        },
        retarget: {
          kicker: "04 / RETARGET / DATA",
          title: "Motion-data retargeting",
          copy: "G1 motions ran on A3U with reduced quality. I adapted HHTools to retarget PICO / SMPL motion into A3U training data, inspected .npz outputs with any4hdmi and manually filtered poor results before training.",
          media: null,
          visual: "process",
          visualLabel: "PICO / SMPL → RETARGET → NPZ → TRAINING",
          process: ["PICO / SMPL", "motion retarget", ".npz", "policy training"],
          context: "Motion data has to be retargeted to A3U's own body proportions and joints.",
          evidence: "Adapted HHTools, generated .npz motions and inspected them with any4hdmi.",
          result: "Connected capture, retargeting, inspection and training; some outputs still required manual filtering.",
        },
        policy: {
          kicker: "05 / POLICY / SIM",
          title: "Policy and simulation response",
          copy: "I trained the A3U policy on retargeted motion data, checked it in sim2sim and tested it on hardware. The first version could walk, but standing and complex motions remained unstable. I continued adjusting the motion mix and training settings while investigating body and collision differences separately.",
          media: "policy",
          visual: "video",
          visualLabel: "POLICY RESPONSE · SIM2SIM",
          caption: "A3U policy response in MuJoCo sim2sim · no PICO target view or real robot shown",
          context: "Prepare a policy for the new body and verify that its motion survives hardware deployment.",
          evidence: "Trained on A3U data, inspected sim2sim response and carried out hardware checks.",
          result: "Walking worked in simulation and after deployment; standing and complex motions still needed improvement.",
        },
        stability: {
          kicker: "06 / STABILITY DEBUG",
          title: "Hardware stability debugging",
          copy: "I compared body responses and joint targets across contact geometry, Kp / Kd and action delay, and collaborated on policy/data revisions that reduced jitter in guarded hardware tests. I traced response latency to clock misalignment and corrected timing; follow-up tests no longer showed the delay.",
          media: "diagnosis",
          secondaryMedia: "control",
          visual: "diagnostic",
          visualLabel: "RESPONSE / GAIN DIAGNOSTICS",
          context: "The preparation pose was fine in simulation, while hardware showed high-frequency shaking and a first-frame jump.",
          evidence: "Compared body responses and joint targets across contact geometry, Kp / Kd and action delay; identified and corrected clock misalignment.",
          result: "Collaborative revisions reduced jitter in guarded hardware tests. After the timing correction, follow-up tests no longer showed the response delay.",
        },
        teleop: {
          kicker: "07 / PICO TELEOP",
          title: "PICO teleoperation",
          copy: "I connected PICO input to A3U teleoperation, first checking mapping and policy response in MuJoCo, then testing arm, body and walking motions on hardware. I checked whether the robot matched the input, responded in time and stayed stable throughout the motion.",
          media: "teleopHardware",
          visual: "video",
          visualLabel: "REAL HARDWARE · PICO TELEOP",
          caption: "REAL HARDWARE · PICO operator and A3U in the same recording",
          context: "Turn tracked human input into a corresponding, stable response on the real robot.",
          evidence: "Checked input in MuJoCo and tested A3U teleoperation, with operator and robot recorded together.",
          result: "PICO input drives visible arm following, body movement and walking responses on A3U.",
        },
      },
      outcomeTitle: "Transfer and motion quality",
      outcomeDone: "I reproduced G1 deployment, adapted A3U's model, data and control interface, and trained and tested policies on hardware. Collaborative policy/data revisions reduced jitter in guarded tests. PICO drives arm, body and walking responses. I traced response latency to clock misalignment; follow-up tests no longer showed the delay after timing correction.",
      outcomeOpen: "Motion quality was the harder part. Adding ground motions improved larger movements and changed some previously stable ones. Shallow squats worked; deeper squats could lose stability. I was balancing the training data and parameters, and performance remained below the original G1 policy when I left in September 2026.",
      evidenceTitle: "A3U adaptation and validation",
      evidenceIntro: "I adapted A3U's model, motion data and control interface. Model views, simulation plots and hardware tests helped me investigate transfer between different robot bodies.",
      a3uOpenLabel: "Open evidence image at full size",
      a3u: {
        asset: { kicker: "02 / MODEL / URDF", title: "A3U model adaptation", copy: "I integrated the URDF and model files, verified joint order and initial configuration, and inspected the loaded MuJoCo model before preparing motions and training." },
        retarget: { kicker: "04 / RETARGET / DATA", title: "Motion-data retargeting", copy: "I adapted the PICO / SMPL to HHTools retargeting flow, inspected .npz motions with any4hdmi and filtered poor results before A3U policy training." },
        diagnosis: { kicker: "06 / STABILITY DEBUG", title: "Motion and response diagnostics", copy: "I compared body responses and joint targets and collaborated on policy/data revisions reducing jitter. Response latency was traced to clock misalignment; follow-up tests no longer showed the delay after timing correction." },
        collision: { kicker: "03 / COLLISION / FOOT MODEL", title: "Foot collision", copy: "I inspected foot and body collisions in four-view overlays and tested a simplified capsule foot model, keeping contact geometry separate from control-gain checks." },
        control: { kicker: "06 / GAIN DIAGNOSTICS", title: "Control gains", copy: "I compared body tilt, gyroscope response and leg targets across Kp / Kd settings, using those responses to guide retuning and retraining." },
        policy: { kicker: "05 / POLICY / SIM", title: "Policy and simulation response", copy: "I checked A3U policy response in sim2real-base-sim before hardware tests. This is the simulation view, with no PICO target or real robot shown." },
        teleop: { kicker: "07 / PICO TELEOP", title: "A3U hardware teleoperation", copy: "I connected PICO input to A3U and checked arm, body and walking responses on hardware. Recording the operator and robot together makes the motion correspondence visible." },
      },
    },
    manipulation: {
      kicker: "04 / CASBOT (Zhongke Huiling) · 2025.12–2026.05",
      secondaryLabel: "Technical profile",
      profileLabels: { api: "Control API", rate: "FR3 ServoJ loop", environment: "Environment" },
      profileValues: { environment: "Real hardware" },
      lead: "I enjoy getting control ideas working on a real arm. I built a spline-motion SDK and FAIRINO FR3 teleoperation, and assisted a colleague with 2-DoF force-feedback experiments. The SDK uses quintic position interpolation, Rodrigues orientation interpolation, Fillet / Zone corner blending and ServoCart targets streamed every 4 ms. I reused it for leader–follower teleoperation with input filtering and look-ahead compensation.",
      motionTitle: "Spline-motion SDK",
      motionIntro: "I independently built this SDK with quintic position interpolation, Rodrigues orientation interpolation, corner blending and ServoCart streaming. IK pre-checks, joint-continuity checks and queue throttling deal with the pauses caused by path transitions and late-arriving targets. It has been used on a PUMA footwear line in Putian.",
      teleopTitle: "FR3 leader–follower teleoperation",
      teleopIntro: "To keep implementation effort low, I reused my spline-motion SDK's interpolation methods for FR3 teleoperation. Input is sampled in the background alongside a 125 Hz control loop; each new input updates the pending target, and the controller replans from the current state only when switching conditions are met. I compared raw input, filtered input, commands and actual position to check jitter and tracking error. Combining filtering, online quintic interpolation and look-ahead compensation reduced joint-tracking RMSE from 5.95° to 1.30° in controlled comparisons.",
      forceNav: "2-DoF force feedback",
      forceTitle: "2-DoF force interaction",
      forceIntro: "I assisted a colleague with force-interaction and force-feedback experiments on a 2-DoF leader–follower setup, including gravity compensation, joint following, contact response and hardware testing.",
      flow: [{"title":"Background sampling","detail":"Alongside the control loop"},{"title":"Latest target","detail":"Replace the pending pose"},{"title":"Filter + interpolate","detail":"Continue the current motion"},{"title":"FR3 execution","detail":"125 Hz ServoJ"}],
      graspCaption: "FR3 hardware grasping",
      recordingsNote: "Two hardware demonstrations; the signal plots below come from a separate recorded run.",
      signalsNav: "Filtering & tracking",
      signalsTitle: "From input filtering to actual tracking",
      signalsIntro: "Compare raw input with Kalman output, updated targets with continuous commands, and commands with measured joint positions. Original timestamps reveal smoothness, response lag and tracking error.",
      forceRoleTitle: "Gravity compensation and contact feedback",
      forceRole: "Assisted a colleague with gravity-compensation, joint-following and contact-torque feedback experiments on a 2-DoF leader–follower setup. Hardware debugging focused on operator feel and contact response.",
      forceLoopTitle: "Bilateral force interaction",
      forceLoop: ["Operator input","Leader motion","Follower tracking","Contact feedback"],
      forceResultTitle: "My contribution",
      forceResult: "Assisted with motion-response checks, gravity compensation and feedback feel during paired joint-following and contact tests. The archived upstream control implementation remains separate.",
      complianceNav: "Impedance & admittance",
      complianceTitle: "Impedance, admittance and compliance",
      complianceIntro: "I built a configurable runner for FAIRINO impedance/admittance experiments with parameter checks and shutdown handling, then ran impedance and admittance experiments on the real arm. The experiment interfaces cover impedance, force/compliance and mixed-drag modes.",
      controlMethodsTitle: "Two force-motion mappings",
      methods: [{"title":"Impedance","mapping":"Motion error → force / torque","copy":"Mass, damping and stiffness define the desired contact behavior, configured through the FAIRINO SDK interfaces."},{"title":"Admittance","mapping":"External force → motion reference","copy":"External force produces a position or velocity reference for compliant contact. My work focused on the experiment runner and parameter checks."}],
      runnerTitle: "FAIRINO experiment runner",
      runnerModes: [{"title":"Impedance","copy":"Joint or Cartesian mass, damping, stiffness and motion limits."},{"title":"Force / compliance","copy":"Coordinated startup and shutdown of force and compliance interfaces."},{"title":"Mixed drag","copy":"Six-axis force and joint-impedance mixed-drag mode."}],
      runnerEngineering: "Parameter validation · Dry-run plans · Return-code checks · Stop-on-exit",
      runnerStatus: "Status: Run on hardware.",
      pairCaption: "Leader–follower arm recording",
      pairCopy: "Paired-arm following on real hardware. The grasping recording and trajectory comparison follow below.",
    },
    drawry: {
      kicker: "05 / Product team · 2025–2026",
      name: "Drawry",
      secondaryLabel: "My role",
      lead: "I like exploring what AI can add to everyday life. Drawry turns a child's drawing into a story to read together. On the team, I refined features and interaction logic, and helped design and present the prototype for a family reading experience.",
      title: "From a child's drawing to a story",
      intro: "I designed around the child and parent: upload a drawing, generate a story and return to it later. I defined key screens, each step's inputs and outputs, and how drawings, stories and shared-reading records fit together in the family space.",
      steps: { upload: "Upload", understand: "Understand", story: "Generate", family: "Family space" },
      contributionTitle: "My contribution",
      contributions: [
        { title: "Product & interaction", copy: "Refined features and interaction logic, turning the family reading experience into key screens and actions." },
        { title: "AI workflow & prototype", copy: "Defined inputs and outputs for image understanding, stories and storyboards, and contributed to the MVP prototype design." },
        { title: "Validation & demo", copy: "Helped prepare the prototype demonstration and pitch materials, presenting the idea through a complete user flow." },
      ],
      videoCaption: "Product prototype demo · muted",
      states: {
        upload: { kicker: "01 / INPUT", title: "Original drawing", copy: "Upload or capture the drawing and keep the source image.", output: "OUTPUT · ORIGINAL DRAWING" },
        understand: { kicker: "02 / UNDERSTAND", title: "Visual elements", copy: "Identify characters, objects and scenes in the drawing.", output: "OUTPUT · CHARACTERS / OBJECTS / SCENE" },
        story: { kicker: "03 / STORY", title: "Story and storyboard", copy: "Generate a story and storyboard from those visual elements.", output: "OUTPUT · STORY + STORYBOARD" },
        family: { kicker: "04 / FAMILY", title: "Family space", copy: "Save drawings, stories and reading history in the family space.", output: "OUTPUT · DRAWINGS / STORIES / READING HISTORY" },
      },
    },
  };

  // Handoff 10 project detail copy. Kept here so the normal language and key
  // validation path remains authoritative for the rebuilt overlays.
  Object.assign(zh.rp0, {
    specs: [
      { value: "1.25 m", label: "身高" }, { value: "34 kg", label: "整机重量" },
      { value: "23", label: "自由度（腿 6×2 · 腰 1 · 臂 5×2）" }, { value: "4 × CAN · 200 Hz", label: "全身电机实时控制" },
      { value: "RDK X5", label: "主控（Ubuntu 22.04 · ROS 2）" }, { value: "36 h", label: "从零件到上机" }
    ],
    specsSource: "参数来自 RoboParty 产品手册与《RPO 标定与部署启动》文档。",
    body: {
      title: "23 个关节，四路 CAN 总线",
      intro: "RPO 的主要结构件为 CNC 加工件，外观件为 3D 打印件。腿部与腰部主关节使用达妙 DM-J10010L 电机，手臂与脚踝连杆使用 DM-4340P。23 个电机按安装位置分配 CAN ID，分四路总线接入主控，以 200 Hz 实时控制，总线负载约 33%。",
      caption: "MuJoCo 前视渲染，关节位置取自官方 MJCF 模型。机器人左侧位于画面右侧。",
      groups: [
        { name: "左腿 · 6", bus: "CAN0 · 0x01–0x06" }, { name: "右腿 · 6", bus: "CAN1 · 0x07–0x0C" },
        { name: "腰部 · 1", bus: "CAN1 · 0x0D（串接右腿）" }, { name: "左臂 · 5", bus: "CAN2 · 0x0E–0x12" },
        { name: "右臂 · 5", bus: "CAN3 · 0x13–0x17" }
      ],
      legCopy: "髋部偏航、横滚、俯仰，膝关节，以及脚踝俯仰与横滚。脚踝由小腿内的电机经连杆驱动。",
      waistCopy: "腰部偏航关节。标定时上半身转动约 120°，与腰部支撑和电池底盖上的限位块接触后定位。",
      armCopy: "肩部俯仰、横滚、偏航，以及肘部俯仰与偏航。",
      bus: { board: "三合一供电板 · USB→CAN ×4", imu: "IMU · 500 Hz", pad: "手柄接收器", note: "1 Mbit/s CAN；开机后由 udev 规则自动启用 can0–can3。" }
    },
    log: {
      title: "36 小时的五个阶段", intro: "组装由全队共同完成；训练与真机部署由我负责。",
      stages: [
        { title: "组装", copy: "全队按手册分段装配：腿部、髋部、腰部、手臂，再安装线材固定件、急停按钮与充电口。螺丝先用较长的定位螺丝对准孔位，再按对角线顺序锁紧，螺纹末端涂螺纹胶；左右腿组件镜像装配。", chips: "CNC · 3D print · 左右镜像" },
        { title: "电机 ID 与 IMU", copy: "用达妙调试工具经 USB 转 CAN 逐个写入 CAN ID 与 Master ID，再检查使能（绿灯）与失能（红灯）。IMU 设为六轴 VRU 模式，波特率 921600，输出 500 Hz。", chips: "0x01–0x17 · 48 V · IMU 500 Hz" },
        { title: "主控与走线", copy: "主控为 RDK X5（Ubuntu 22.04），经三合一供电板上的四路 USB 转 CAN 连接全身电机，IMU 与手柄接收器直接接入主控。udev 规则把每个 USB 口与设备绑定，开机后 can0–can3 自动启用；部署进程获得实时优先级 98。CAN 端口用 UV 胶加固，防止运动中脱落。", chips: "RDK X5 · ROS 2 Humble · FastDDS · RT 98" },
        { title: "零位标定", copy: "机器人挂在吊架上悬空。手臂插入 18 mm 销钉、腿部插入 22 mm 销钉固定零位，腰部转到限位块处。运行 set_zero.py，按 1 到 23 的顺序逐个核对零位，偏差过大的关节重新标零，最后拆除销钉。", chips: "吊架悬空 · 18 / 22 mm · set_zero.py" },
        { title: "训练与上机", copy: "我用官方 roboparty_train（Isaac Lab）训练动作跟踪策略，参考动作为“奶龙捧腹大笑”。策略在 MuJoCo 中完成 sim2sim 验证后导出为 ONNX；部署框架在 RDK X5 上以 ONNX Runtime 推理，动作数据以 NPZ 格式读取。", chips: "Isaac Lab · sim2sim · ONNX Runtime · NPZ" }
      ]
    },
    launch: {
      title: "上机前的九个步骤", intro: "官方安全操作指南要求上机流程在吊架保护下逐步进行。下方为可操作的模拟流程：依次完成充电、紧固、使能与落地，最后启动策略。",
      steps: [
        { title: "电压检查", copy: "电池电压低于 50 V 时先充电。欠压会触发保护，机器人可能在运行中掉电。", status: "battery ≥ 50 V" },
        { title: "结构检查", copy: "重点核对脚踝连杆的紧固状态。连杆松动时脚踝发力异常，机器人在推理阶段无法站稳。", status: "ankle linkage: torqued" },
        { title: "手柄配对", copy: "手柄设为 XInput 模式，并按 Home 键与接收器配对。", status: "joy: XInput paired" },
        { title: "使能", copy: "按 X 键，全身电机指示灯由红变绿；再按一次确认可以失能，随后重新使能。", status: "motors: enabled" },
        { title: "零位核对", copy: "订阅关节话题，确认各关节与默认角度的偏差足够小。偏差较大时回到标定步骤。", status: "joint offset ≈ default" },
        { title: "复位", copy: "在吊架悬空状态下按 A 键复位。复位前用手把肢体摆到接近零位的姿态，避免阶跃冲击损伤减速器。", status: "reset: done" },
        { title: "落地", copy: "降下吊架，确认双脚完全踩实地面，重心分布均匀。", status: "feet: on the floor" },
        { title: "摇杆清零", copy: "全行程拨动左右摇杆，并按压 LT、RT 数次，消除摇杆死区与漂移。", status: "sticks: centred" },
        { title: "推理", copy: "用 screen -r inference_node 确认推理节点无报错后，按 B 键进入推理。监护员握住吊架控制绳，随时准备按 X 失能。", status: "inference_node: running" }
      ],
      source: "流程依据《RPO 标定与部署启动》与《安全操作指南 V1.1.1》。", prev: "上一步", next: "下一步"
    },
    laugh: {
      title: "从参考动作到 23 个电机", intro: "参考动作先转换为关节轨迹，策略在仿真中学习跟踪这些轨迹，再部署到真机复现。下方为 MuJoCo 中的动作示意，时间轴标出各阶段。",
      phases: [ { range: "0–0.8", title: "双手捧腹" }, { range: "0.8–7.4", title: "三次后仰与弯腰" }, { range: "7.4–10.6", title: "站直，双手比对号" }, { range: "10.6–12", title: "回到站姿" } ],
      pipeline: "参考动作 → 关节轨迹（NPZ） → Isaac Lab 训练 → MuJoCo sim2sim → ONNX → RDK X5 · 200 Hz"
    }
  });
  Object.assign(en.rp0, {
    specs: [
      { value: "1.25 m", label: "Height" }, { value: "34 kg", label: "Weight" },
      { value: "23", label: "DoF (legs 6×2 · waist 1 · arms 5×2)" }, { value: "4 × CAN · 200 Hz", label: "Whole-body motor control" },
      { value: "RDK X5", label: "Main controller (Ubuntu 22.04 · ROS 2)" }, { value: "36 h", label: "Parts to policy on hardware" }
    ],
    specsSource: "Specs from RoboParty's product manual and its calibration-and-deploy guide.",
    body: {
      title: "23 joints on four CAN buses",
      intro: "RPO's frame is CNC-machined and its shell is 3D-printed. The leg and waist joints run on Damiao DM-J10010L motors; the arms and the ankle linkages use DM-4340P. Each of the 23 motors gets a CAN ID by position, and four buses carry them to the main controller at 200 Hz, with each bus about a third full.",
      caption: "MuJoCo front render; joint positions come from the official MJCF model. The robot's left is on your right.",
      groups: [
        { name: "Left leg · 6", bus: "CAN0 · 0x01–0x06" }, { name: "Right leg · 6", bus: "CAN1 · 0x07–0x0C" },
        { name: "Waist · 1", bus: "CAN1 · 0x0D, chained to the right leg" }, { name: "Left arm · 5", bus: "CAN2 · 0x0E–0x12" },
        { name: "Right arm · 5", bus: "CAN3 · 0x13–0x17" }
      ],
      legCopy: "Hip yaw, roll and pitch, the knee, and ankle pitch and roll. The ankle is driven through a linkage by motors housed in the shank.",
      waistCopy: "Waist yaw. To zero it, the upper body turns about 120° until it meets the stops on the waist support and battery cover.",
      armCopy: "Shoulder pitch, roll and yaw, plus elbow pitch and yaw.",
      bus: { board: "3-in-1 power board · USB→CAN ×4", imu: "IMU · 500 Hz", pad: "Gamepad receiver", note: "1 Mbit/s CAN; udev rules bring can0–can3 up at boot." }
    },
    log: {
      title: "Thirty-six hours in five stages", intro: "The whole team built the robot. Training and deployment on hardware were mine.",
      stages: [
        { title: "Build", copy: "The team built it in sections from the manual: legs, hips, waist, arms, then the cable guides, the e-stop and the charge port. A longer locating screw lines up each part before the rest go in diagonally, with threadlocker on the last few threads. The two legs are mirror images.", chips: "CNC · 3D print · mirrored legs" },
        { title: "Motor IDs and IMU", copy: "Each motor got its CAN ID and master ID over a USB-to-CAN adapter in Damiao's tool, followed by an enable check (green) and a disable check (red). The IMU went into six-axis VRU mode at 921600 baud and 500 Hz.", chips: "0x01–0x17 · 48 V · IMU 500 Hz" },
        { title: "Controller and wiring", copy: "The controller is an RDK X5 on Ubuntu 22.04. A 3-in-1 power board carries four USB-to-CAN links out to the motors, and the IMU and gamepad receiver plug straight into the X5. udev rules pin each USB port to its device so can0–can3 come up on boot, and the deploy process runs at real-time priority 98. The CAN ports get a dab of UV glue so they survive the robot moving.", chips: "RDK X5 · ROS 2 Humble · FastDDS · RT 98" },
        { title: "Zeroing", copy: "The robot hangs from the gantry. 18 mm pins hold the arms at zero, 22 mm pins hold the legs, and the waist turns to its stop. set_zero.py walks joints 1 to 23; any joint that reads too far off is zeroed again, and the pins come out at the end.", chips: "on the gantry · 18 / 22 mm · set_zero.py" },
        { title: "Train and deploy", copy: "I trained the motion-tracking policy with RoboParty's roboparty_train on Isaac Lab, with a Nailong belly-laugh clip as the reference. After a sim2sim check in MuJoCo it was exported to ONNX, and the deploy stack runs it with ONNX Runtime on the X5, reading the motion as NPZ.", chips: "Isaac Lab · sim2sim · ONNX Runtime · NPZ" }
      ]
    },
    launch: {
      title: "Nine steps before it laughs", intro: "RoboParty's safety guide runs start-up on a gantry, one step at a time. Here the robot is yours: charge it, bolt it, wake it up and set it down. If all goes well, it laughs.",
      steps: [
        { title: "Battery check", copy: "Below 50 V the pack is charged first. Undervoltage trips the protection and can drop the robot mid-run.", status: "battery ≥ 50 V" },
        { title: "Fasteners", copy: "Check the ankle linkages are torqued down. A loose linkage gives the ankle the wrong force, and the robot cannot stand during inference.", status: "ankle linkage: torqued" },
        { title: "Gamepad", copy: "Set the gamepad to XInput and pair it to the receiver with Home.", status: "joy: XInput paired" },
        { title: "Enable", copy: "X turns every motor LED from red to green. Press it again to confirm it disables, then enable again.", status: "motors: enabled" },
        { title: "Zero check", copy: "Read the joint topic and confirm every joint sits close to its default angle. Large offsets send you back to zeroing.", status: "joint offset ≈ default" },
        { title: "Reset", copy: "Still on the gantry, A resets to the zero pose. Guide the limbs close to it by hand first so nothing snaps into place and strains a gearbox.", status: "reset: done" },
        { title: "Lower", copy: "Lower the gantry until both feet sit flat and the weight is even.", status: "feet: on the floor" },
        { title: "Clear sticks", copy: "Sweep both sticks through their full range and tap LT and RT a few times to clear drift.", status: "sticks: centred" },
        { title: "Inference", copy: "Once screen -r inference_node shows no errors, B starts inference. The spotter keeps a hand on the gantry rope and a thumb near X.", status: "inference_node: running" }
      ],
      source: "Based on RoboParty's calibration-and-deploy guide and safety guide V1.1.1.", prev: "Previous", next: "Next"
    },
    laugh: {
      title: "From a laughing meme to 23 motors", intro: "The reference clip becomes joint trajectories, the policy learns to track them in simulation, and the robot replays them on hardware. Below is a MuJoCo sketch of the motion with its phases marked.",
      phases: [ { range: "0–0.8", title: "Hands to belly" }, { range: "0.8–7.4", title: "Lean back, bow, three times" }, { range: "7.4–10.6", title: "Stand up, two matching check marks" }, { range: "10.6–12", title: "Back to standing" } ],
      pipeline: "Reference clip → joint trajectories (NPZ) → Isaac Lab training → MuJoCo sim2sim → ONNX → RDK X5 · 200 Hz"
    }
  });
  const egoArchZh = {
    openOriginal: "查看原始架构图 ↗",
    cols: [ { title: "01 佩戴与场地", sub: "设备位置；人体正面示意" }, { title: "02 传感设备", sub: "数据与状态从左向右进入主机" }, { title: "03 接入与适配", sub: "建议拓扑；虚线为待核接口" }, { title: "04 主机与记录", sub: "背包 / 腰部；配置与性能待实测" } ],
    site: { title: "SteamVR 定位基站", copy: "固定场地布置，外部独立供电；为 Tracker 提供光学定位参考。", wear: "T1 左腕 · T2 右腕 · T3 胸部。D405 与同侧手腕的 Tracker 刚性固定，标定外参，重新佩戴后检查位移；线缆留弯防拉脱，背包散热。" },
    lanes: [
      { cat: "vision", sensor: "头部 RealSense ×1 + 腕部 D405 ×2", sensorSub: "第一视角与左右手腕近距离深度；共 3 台相机", link: "USB 3", adapter: "A 相机 USB 3 接入", adapterSub: "按实际 USB 控制器拓扑分配端口；三台相机总带宽需实测，必要时分控制器。", status: "solid" },
      { cat: "motion", sensor: "Vive Tracker 3.0 ×3", sensorSub: "T1 左腕 / T2 右腕 / T3 胸部，6DoF；双腕与胸部跟踪", link: "无线", adapter: "B 原厂接收器 ×3 + 供电 Hub", adapterSub: "USB 上行至主机；接收器延长并分散布置，检查遮挡与无线共存。", status: "solid" },
      { cat: "motion", sensor: "Quest 3S 头戴交互", sensorSub: "拟采集头显位姿、交互事件与应用日志；可用 API、时间戳与导出能力待核", link: "待核", adapter: "C Quest 应用与数据导出", adapterSub: "USB 或 Wi-Fi 方案待选，拟加本地日志；双向时钟校准，断线缓存后导出文件。", status: "dashed" },
      { cat: "physio", sensor: "sEMG / UDCAP 双手手套 / CYMPLE 面捕", sensorSub: "肌电、手部姿态、面部信号分别接入；厂商 SDK 与接收端型号待核", link: "待核", adapter: "D 原厂接收端 + SDK 适配", adapterSub: "逐设备确认有线或无线链路与输出字段，保留原始时间、序号与质量标记。", status: "dashed" },
      { cat: "audio", sensor: "头顶 16 麦 MEMS 环形阵列", sensorSub: "现状：15 路有效，1 路受损；修复或屏蔽坏道后重做通道与阵列标定", link: "待核", adapter: "E 多通道音频采集前端", adapterSub: "采样率与原始通道输出、接主机方式待核；Orange Pi Zero2 方案继续使用前先验证多通道链路。", status: "dashed" },
      { cat: "physio", sensor: "掌压薄膜 + 霍尔形变臂环", sensorSub: "掌压为压阻式；臂环测量前臂肌肉形变。厂商提供数字输出时优先用原厂采集端", link: "待核", adapter: "F 信号调理 + ADC / MCU", adapterSub: "仅模拟输出走 ADC，数字输出走原厂接口；本地计数与缓冲，记录零点、量程与运动伪迹。", status: "dashed" }
    ],
    host: [ { title: "x86 采集主机 · 初配 32 GB RAM", copy: "独立采集进程与队列，统一会话与状态管理；运行 RealSense SDK 2.0、SteamVR 与厂商适配层；持续监控 CPU、USB、内存、写盘与温度。" }, { title: "T 统一时间服务", copy: "以主机单调时钟为基准，每台设备拟合 t = a·d + b（a 修正漂移，b 修正偏移）；保留原始时间、接收时间与可得的计数器，注明曝光、采样、预测位姿等时间戳语义，重连后重新估计映射。" }, { title: "R 容错记录与现场质检", copy: "缓存、分段写盘、校验和、掉线告警与缺口标记；单路故障时其余通道继续记录并标出降级状态；会话清单记录设备配置、标定、同步残差与异常日志。" }, { title: "NVMe SSD · 初步规划 4 TB", copy: "容量按实际码率 × 时长 + 余量核算；采集后导出至工作站，用于回放、质检、标定与备份。" } ],
    sync: { title: "同步事件发生器（建议新增）", copy: "共源 LED → 可见相机；声音 → 麦克风；电气边沿 → 支持的输入。Quest 采用时钟映射加可观测事件验证。D405 没有外部同步引脚，事件对齐后各相机的曝光时刻仍可能有差异。" },
    power: { title: "P 电池与分路供电（建议）", copy: "容量 Wh ≥ 平均功率 × 4 h ÷ 效率 × 余量系数（例如 1.25），再按峰值电流、可用容量与温升修正；配 BMS、保险与限流，逐路核算电压与电流。", branches: ["P1 主机 / 内置 SSD · 匹配 DC/DC 与启动峰值", "P2 USB 外设 / ADC · 相机端口供电计入所属支路", "P3 Quest 独立支路 · 确认边用边充与温升", "P4 触觉独立支路 · 可选，隔离模拟前端干扰"] },
    haptics: "可选触觉扩展：胸部触觉件与 T3 分开固定；驱动模块配看门狗与急停，限流，控制超时进入安全状态；主机记录控制命令与反馈时间戳。",
    validate: "验证顺序：单设备接口与功耗 → 全链路 ≥ 4 h 台架 → 佩戴运动、遮挡与无线共存 → 回放核验同步误差与数据完整性。",
    legend: ["视觉 / 音频", "运动跟踪", "生理 / 接触", "供电 / 控制", "光学定位参考", "待核接口"], powerToggle: "显示供电支路",
    note: "依据 V1.1 图重绘的 V1.2 工程改进建议（2026.09），原有设备保留。连线表示方案；接口、SDK、实际功耗与同步精度均需验证。本图为系统架构，非电气施工接线图。"
  };
  const egoArchEn = {
    openOriginal: "Open the original slide ↗",
    cols: [ { title: "01 Wearing + site", sub: "Device positions, front view" }, { title: "02 Sensors", sub: "Data and status flow left to right" }, { title: "03 Interfaces", sub: "Proposed topology; dashed = to confirm" }, { title: "04 Host + recording", sub: "Backpack or waist; specs to be measured" } ],
    site: { title: "SteamVR base stations", copy: "Fixed on site with their own power, giving the Trackers an optical reference.", wear: "T1 left wrist · T2 right wrist · T3 chest. Each D405 is rigidly mounted with the Tracker on the same wrist, the extrinsics are calibrated, and a re-fit gets a displacement check. Cables keep slack against pull-out, and the backpack needs airflow." },
    lanes: [
      { cat: "vision", sensor: "Head RealSense ×1 + wrist D405 ×2", sensorSub: "First-person view plus close-range depth at both wrists; three cameras", link: "USB 3", adapter: "A · Cameras on USB 3", adapterSub: "Ports assigned by the real USB controller layout. Total bandwidth for three cameras is to be measured, with separate controllers if needed.", status: "solid" },
      { cat: "motion", sensor: "Vive Tracker 3.0 ×3", sensorSub: "T1 left wrist / T2 right wrist / T3 chest, 6DoF each", link: "wireless", adapter: "B · Vendor dongles ×3 + powered hub", adapterSub: "USB up to the host. Dongles go on extensions and are spread out; occlusion and radio coexistence get checked.", status: "solid" },
      { cat: "motion", sensor: "Quest 3S headset", sensorSub: "Planned: headset pose, interaction events and app logs. Available APIs, timestamps and export are to be confirmed.", link: "to confirm", adapter: "C · Quest app and export", adapterSub: "USB or Wi-Fi still to choose, with a local log planned. Clocks are calibrated both ways, and data is buffered through dropouts and exported as files.", status: "dashed" },
      { cat: "physio", sensor: "sEMG / UDCAP gloves / CYMPLE face capture", sensorSub: "Muscle activity, hand pose and face signals, each on its own path. Vendor SDKs and receiver models are to be confirmed.", link: "to confirm", adapter: "D · Vendor receivers + SDK adapters", adapterSub: "Wired or wireless link and output fields confirmed per device, keeping raw time, sequence numbers and quality flags.", status: "dashed" },
      { cat: "audio", sensor: "16-mic MEMS ring array above the head", sensorSub: "Status: 15 working channels, 1 damaged. Repair or mask it, then redo channel and array calibration.", link: "to confirm", adapter: "E · Multichannel audio front end", adapterSub: "Sample rate, raw channel output and host link are to be confirmed. The Orange Pi Zero2 setup needs its multichannel path verified before further use.", status: "dashed" },
      { cat: "physio", sensor: "Palm pressure film + Hall-effect arm band", sensorSub: "The palm film is piezoresistive; the band measures forearm muscle deformation. Vendor digital output is preferred where it exists.", link: "to confirm", adapter: "F · Signal conditioning + ADC / MCU", adapterSub: "Analog-only sensors go through the ADC; digital ones use the vendor interface. Local counters and buffering, with zero, range and motion artefacts logged.", status: "dashed" }
    ],
    host: [ { title: "x86 capture host · 32 GB RAM to start", copy: "Separate capture processes and queues under one session and state manager, running RealSense SDK 2.0, SteamVR and vendor adapters, with CPU, USB, memory, disk writes and temperature watched throughout." }, { title: "T · Unified time service", copy: "The host's monotonic clock is the reference, and each device gets a fit t = a·d + b (a for drift, b for offset). Raw time, receive time and any counters are kept, each timestamp says whether it marks exposure, sampling or a predicted pose, and the mapping is re-estimated after reconnects." }, { title: "R · Fault-tolerant recording and on-site QC", copy: "Buffering, segmented writes, checksums, dropout alarms and gap markers. If one stream fails the rest keep recording, flagged as degraded. A session manifest holds device configs, calibration, sync residuals and the error log." }, { title: "NVMe SSD · 4 TB planned", copy: "Sized as real bitrate × duration plus headroom. After a session the data goes to a workstation for replay, QC, calibration and backup." } ],
    sync: { title: "Sync-event generator (proposed)", copy: "One source drives an LED for the cameras, a sound for the mics and an electrical edge for wired inputs. The Quest relies on clock mapping checked against observable events. The D405 has no external sync pin, so after event alignment each camera's exposure time can still differ slightly." },
    power: { title: "P · Battery and split power (proposed)", copy: "Capacity in Wh ≥ average power × 4 h ÷ efficiency × a margin such as 1.25, then corrected for peak current, usable capacity and temperature rise, with a BMS, fuses and current limits on every branch.", branches: ["P1 Host / internal SSD · DC/DC sized for start-up peaks", "P2 USB peripherals / ADC · camera port power counted on its branch", "P3 Quest on its own branch · charge-while-running and heat to confirm", "P4 Haptics on its own branch · optional, kept away from the analog front ends"] },
    haptics: "Optional haptics: the chest actuator mounts apart from T3. Its driver has a watchdog, an e-stop and current limits, and drops to a safe state on a control timeout. The host logs every command and its feedback timestamp.",
    validate: "Validation order: each device's interface and power → the full chain on a bench for ≥ 4 h → worn, moving, occluded, with radios sharing the air → replay to check sync error and completeness.",
    legend: ["Vision / audio", "Motion tracking", "Physiological / contact", "Power / control", "Optical reference", "To confirm"], powerToggle: "Show power branches",
    note: "Redrawn from the V1.2 engineering proposal (Sep 2026), which kept the V1.1 devices. Lines show the plan; interfaces, SDKs, real power draw and sync accuracy all needed validation. This is a system diagram, not a wiring diagram."
  };
  zh.ego.archx = egoArchZh;
  en.ego.archx = egoArchEn;
  Object.assign(zh.ego, {
    specs: [{ value: "6", label: "感知层" }, { value: "3", label: "RGB-D 相机（头部 + 双腕）" }, { value: "3", label: "Vive Tracker 3.0" }, { value: "16", label: "MEMS 环形麦克风阵列通道" }, { value: "≥ 4 h", label: "连续采集目标" }, { value: "32 GB · 4 TB", label: "采集主机内存 · NVMe 规划" }],
    week: {
      title: "五天完成上半身联调", intro: "2026 年 9 月底，团队按四个角色制定第一周计划，目标是完成上半身全设备联调、标签与时间核验、60 分钟稳定性测试和评分原型。四个角色的工作我在项目期间均承担过；下方日程为 A 角色（设备采集与时间测量）的五天安排。",
      scope: { e1: "E1 必需：头、胸、双腕共 4 路视觉；胸与双腕 3 个 Tracker；双手套与局部压力；右 8 + 左 2 路 EMG；右臂霍尔。", e2: "E2 扩展：音频、面捕等，可用时短测，最多 45 分钟，每加入一类后复查 E1。" },
      roles: [{ name: "A 设备采集与时间测量", copy: "视觉、生理与压力采集，全系统集成，时间映射与稳定性测试。" }, { name: "B 穿戴、压力规则与标签", copy: "装配检查、任务操作、压力标签规则与初审。" }, { name: "C 数据读取、回放与评分", copy: "独立读回、统一回放、质量统计与评分程序。" }, { name: "D 接口协作、独立参考与复核", copy: "Tracker 与手套接口、独立时间参考、标签复核与验收。" }],
      planFor: "日程：A 角色",
      days: [
        { title: "设备登记与首份数据", work: "为每台设备编号，记录型号、SDK 与系统版本、供电和端口；与 C 约定序号、设备时间、接收时间和单位；先用原厂例程录 1 分钟，逐流补齐样例并读回后再录 10 分钟。", deliver: "设备登记表、接线图、配置与启动命令；注明每一路时间戳的含义。" },
        { title: "全 E1 写盘", work: "视觉组与非视觉组分别测试，再以同一配置让全部 E1 写盘，先 2 分钟、再 20 分钟；录穿戴检查与 10 段演练；E2 逐类加入。", deliver: "最终候选配置与启动、停止、收尾、恢复 SOP。" },
        { title: "时间映射", work: "按时间参考方案校准参考自身延迟；采集拟合事件，把设备时间映射到主机时间；保存映射参数、时钟段与拟合事件 ID；下午录第一批四任务审计数据。", deliver: "映射文件与版本；拟合事件清单。用于验证的事件不参与拟合。" },
        { title: "60 分钟稳定性", work: "固定配置连续录制 60 分钟，首、中、末各留验证参考；停止后在台架上断开并恢复一个数字接收端；下午录第二批审计数据。", deliver: "稳定性报告草稿：断流区间、对其他流的影响、恢复后的新时钟段。" },
        { title: "时间与稳定性报告", work: "汇总逐流丢失、最长缺口与实际存储需求；按链路计算验证残差的数量、P50、P95、最大值与参考误差；由 D 按 SOP 独立启动一次，记录遗漏步骤。", deliver: "时间报告、稳定性报告、最终配置与备份记录。主机接收时间与采样时间分开记录。" }
      ],
      audit: "标签审计覆盖四类任务：容器、插块与连接器、双手转移、柔性物整理。两批采集，每批每类任务 15 个参考事件 + 15 个负片段，目标共 240 个审计单元；真值来自独立参考，压力只用于生成标签。",
      targetsTitle: "第一周候选验收值", targetsNote: "以上为计划阶段的候选验收值。报告需列出分母、样本量与不确定性，无法测量的项目记为未验证。实测结果不在本页公开。",
      targets: [{ metric: "标签精确率 / 召回率", value: "≥ 95%" }, { metric: "生理–标签残差 P95", value: "≤ 10 ms" }, { metric: "相机参考残差 P95", value: "≤ 20 ms" }, { metric: "onset 半宽", value: "≤ 20 ms" }, { metric: "逐流丢失", value: "< 1%" }, { metric: "共同可评分比例", value: "≥ 90%" }]
    }
  });
  Object.assign(en.ego, {
    specs: [{ value: "6", label: "Sensing layers" }, { value: "3", label: "RGB-D cameras (head + both wrists)" }, { value: "3", label: "Vive Tracker 3.0" }, { value: "16", label: "MEMS ring-array channels" }, { value: "≥ 4 h", label: "Continuous recording target" }, { value: "32 GB · 4 TB", label: "Capture host RAM · planned NVMe" }],
    week: {
      title: "Five days to bring up the upper body", intro: "In late September 2026 the team planned week one around four roles: bring up every upper-body device, check labels and timing, run a 60-minute stability test, and build a scoring prototype. Over the project I worked in all four roles. The day plan below is the one for role A, device capture and timing.",
      scope: { e1: "E1, required: four cameras (head, chest, both wrists), three Trackers (chest, both wrists), both gloves with local pressure, 8 + 2 EMG channels (right + left), and the right Hall band.", e2: "E2, extras: audio, face capture and the like, tested for up to 45 minutes when available, with E1 rechecked after each addition." },
      roles: [{ name: "A · Capture and timing", copy: "Vision, physiological and pressure capture, system integration, time mapping and the stability run." }, { name: "B · Wearing, pressure rules and labels", copy: "Fit checks, running the tasks, pressure-label rules and first review." }, { name: "C · Reading, replay and scoring", copy: "Independent read-back, shared-cursor replay, QC statistics and the scorer." }, { name: "D · Interfaces, independent reference and review", copy: "Tracker and glove interfaces, the independent timing reference, label review and sign-off." }],
      planFor: "Plan shown: role A",
      days: [
        { title: "Register and first files", work: "Number every device and log its model, SDK and OS, power and port. Agree sequence numbers, device time, receive time and units with C. Record 1 minute with the vendor samples, fill in every stream until it reads back, then record 10 minutes.", deliver: "Device register, wiring diagram, configs and commands, with the meaning of every stream's timestamps." },
        { title: "Full E1 to disk", work: "Test the vision group and the rest separately, then write all of E1 to disk on one config, 2 minutes then 20. Record the fit check and 10 rehearsal runs. Add E2 one type at a time.", deliver: "Final candidate config and the start, stop, wrap-up and recovery SOP." },
        { title: "Time mapping", work: "Calibrate the reference's own latency, record fitting events, and map each device clock onto host time. Save the mapping, clock segments and fitting-event IDs. In the afternoon, record the first batch of the four audit tasks.", deliver: "Mapping files and versions, plus the fitting-event list. Validation events stay out of the fit." },
        { title: "60-minute stability", work: "Record 60 minutes on a fixed config with validation references at the start, middle and end. Afterwards, on the bench, unplug and restore one digital receiver. Record the second audit batch in the afternoon.", deliver: "Stability report draft: dropout windows, effects on other streams, and the new clock segment after recovery." },
        { title: "Timing and stability reports", work: "Summarise per-stream loss, the longest gap and real storage needs. Compute validation residuals per link: count, P50, P95, max and reference error. D then starts the system alone from the SOP while I note any missing step.", deliver: "Timing report, stability report, final config and backup record, with host receive time kept apart from sample time." }
      ],
      audit: "The label audit covers four tasks: containers, inserts and connectors, two-hand transfers, and tidying soft objects. Two batches, each with 15 reference events and 15 negative segments per task, for 240 audit units in total. Ground truth comes from an independent reference; pressure only produces the labels.",
      targetsTitle: "Week-one candidate targets", targetsNote: "These were candidate acceptance targets from the plan. Reports had to give denominators, sample sizes and uncertainty, and anything that could not be measured was marked unverified. Measured results are not published here.",
      targets: [{ metric: "Label precision / recall", value: "≥ 95%" }, { metric: "Physiological–label residual P95", value: "≤ 10 ms" }, { metric: "Camera reference residual P95", value: "≤ 20 ms" }, { metric: "Onset half-width", value: "≤ 20 ms" }, { metric: "Per-stream loss", value: "< 1%" }, { metric: "Jointly scorable share", value: "≥ 90%" }]
    }
  });

  Object.assign(zh, {
    undergrad: {
      kicker: "06 / 华北科技学院 · 本科毕业设计 · 2023–2024",
      title: "自主搬运机器人",
      lead: "本科毕业设计中，我完成了一台物流搬运机器人的机械结构设计，并把 STM32 运动控制与树莓派上的 OpenCV 视觉接成一套系统。机器人依次完成二维码与颜色识别、目标定位、抓取、搬运、定点放置和自主返回。该设计获评 2024 年优秀毕业设计。",
      spec: [{ value: "STM32", label: "运动控制" }, { value: "Raspberry Pi", label: "视觉主控" }, { value: "OpenCV", label: "二维码与颜色识别" }, { value: "6", label: "任务环节" }, { value: "2024", label: "优秀毕业设计" }]
    },
    tower: {
      kicker: "07 / 中国铁塔 · 2025.05–12",
      title: "无人机亚洲象检测",
      lead: "在中国铁塔的无人机亚洲象检测项目中，我负责数据处理、YOLOv11 的训练与优化，以及模型在边缘设备上的部署。通过难例迭代、数据增强和 SimAM 注意力模块的调整，误报降低 85%，并在真实视频流和现场试点中完成验证。",
      spec: [{ value: "YOLOv11", label: "检测模型" }, { value: "SimAM", label: "注意力模块" }, { value: "−85%", label: "误报" }, { value: "Edge", label: "边缘部署" }, { value: "2025", label: "现场试点" }]
    }
  });
  Object.assign(en, {
    undergrad: {
      kicker: "06 / NCIST · Undergraduate thesis · 2023–2024",
      title: "Autonomous transport robot",
      lead: "For my undergraduate thesis I designed the mechanism of a transport robot and joined STM32 motion control with OpenCV vision on a Raspberry Pi. The robot reads QR codes and colours, locates the target, picks it up, carries it, sets it down at a marked spot and drives itself back. It was rated an outstanding thesis in 2024, which was nice, since it was also my first robot.",
      spec: [{ value: "STM32", label: "Motion control" }, { value: "Raspberry Pi", label: "Vision computer" }, { value: "OpenCV", label: "QR and colour recognition" }, { value: "6", label: "Task stages" }, { value: "2024", label: "Outstanding thesis" }]
    },
    tower: {
      kicker: "07 / China Tower · 2025.05–12",
      title: "Spotting elephants from a drone",
      lead: "On China Tower's drone project for detecting Asian elephants, I handled the data, trained and tuned YOLOv11, and deployed it on an edge device. Hard-example rounds, data augmentation and a SimAM attention block cut false alarms by 85%. Rocks and tree stumps were the usual suspects. The model was then checked on live video and in field pilots.",
      spec: [{ value: "YOLOv11", label: "Detector" }, { value: "SimAM", label: "Attention block" }, { value: "−85%", label: "False alarms" }, { value: "Edge", label: "On-device" }, { value: "2025", label: "Field pilots" }]
    }
  });
  zh.ego.leadSecond = "我负责系统集成：设备接入、统一时间基准与同步验证、容错记录，以及面向 4 小时采集的供电规划。";
  en.ego.leadSecond = "I handled system integration: bringing devices up, planning the shared time base and sync checks, fault-tolerant recording and power for 4-hour sessions.";

  // Detail pages (home-v16-detail.js). zh is formal; en is written separately.
  zh.detail = {
    undergrad: {
      run: {
        title: "一次完整的搬运任务", chip: "REAL · 本科毕业设计真机",
        intro: "任务码规定两圈的取料顺序，机器人据此完成六个物块的取料、摆放与码垛。分段记录与录像同步，点击任一阶段可跳转至对应时刻。",
        code: "任务码", codeNote: "1 红 · 2 绿 · 3 蓝", boardAlt: "六个物块在原料转盘、车载料盘、粗加工区和精加工区之间的位置，随录像更新",
        zones: ["原料转盘", "车载料盘", "粗加工区", "精加工区（二层 / 一层）"],
        steps: [
          { title: "启停区出发", copy: "离开启停区，前往二维码识别位置。" },
          { title: "读取任务码", copy: "识别二维码，得到“红绿蓝 + 红蓝绿”两圈的搬运顺序。" },
          { title: "原料区取料", copy: "识别物块颜色，按顺序从转盘抓取三个物块并装入料盘。" },
          { title: "粗加工区定位", copy: "识别对应靶心，对车身位置偏差进行补偿。" },
          { title: "摆放与再装载", copy: "按颜色放入对应靶心，随后依次抓取并装回料盘。" },
          { title: "精加工区二层码垛", copy: "靶心贴纸不平整，影响识别，本次定位补偿用时较长。" },
          { title: "第二圈取料", copy: "返回原料区，按“红蓝绿”的顺序抓取第二批物块。" },
          { title: "第二圈摆放与装载", copy: "地面不平整使车身倾斜，重新完成靶心定位后摆放并装载。" },
          { title: "精加工区一层码垛", copy: "靶心定位较快，依次放置三个物块。" },
          { title: "返回启停区", copy: "收起升降机构，回到启停区。" }
        ],
        note: "阶段与物块位置依据录像画面整理。"
      },
      system: {
        title: "视觉与运动控制的分工", feedback: "到位反馈", links: ["图像", "目标偏差", "运动指令", "驱动信号"],
        nodes: [{ title: "摄像头", copy: "采集前方图像" }, { title: "树莓派 · OpenCV", copy: "识别二维码与颜色，计算目标位置" }, { title: "串口通信", copy: "传递识别结果与运动指令" }, { title: "STM32", copy: "执行底盘与机械臂的运动控制" }, { title: "执行机构", copy: "底盘、升降机构、机械臂与夹爪" }]
      },
      aim: {
        title: "靶心定位与偏差补偿", chip: "示意", nudge: "重新施加偏差", moving: "补偿中", done: "偏差进入允许范围，放置物块", axisX: "控制步", axisY: "靶心偏差",
        alt: "示意动画：靶心与夹爪中心的偏差逐步减小，进入允许范围后放置物块",
        intro: "到达加工区后，车身与靶心之间存在位置偏差。摄像头识别靶心圆环，依据偏差修正车身位置，随后放置物块。"
      }
    },
    tower: {
      sim: { title: "从航拍画面到告警", intro: "检测画面以仿真呈现，检测框随画面实时绘制。切换两个状态，可对比难例迭代前后石块与倒木引起的误报。", chip: "SIM · 示意，非项目数据", before: "迭代前", after: "迭代后", herd: "检出大象", false: "误报框" },
      pipe: {
        title: "训练迭代与边缘部署", intro: "现场核验得到的误报与漏检样本回流训练，更新后的模型再次部署到边缘设备。", rows: ["训练", "部署"], links: ["模型权重", "误报与漏检样本"],
        nodes: [{ title: "数据处理", copy: "清洗、标注与划分航拍数据" }, { title: "YOLOv11 + SimAM", copy: "引入注意力模块并调整训练" }, { title: "数据增强", copy: "扩充光照、尺度与遮挡变化" }, { title: "难例挖掘", copy: "整理误报与漏检样本" }, { title: "航拍视频流", copy: "无人机实时画面" }, { title: "边缘推理", copy: "在算力受限条件下运行模型" }, { title: "检测告警", copy: "输出目标位置与置信度" }, { title: "现场核验", copy: "以视频流与试点结果检查效果" }]
      },
      simam: { title: "SimAM 注意力的计算过程", intro: "SimAM 是一种无参数的注意力模块，依据每个位置与通道均值的差异计算注意力权重，使特征突出的区域获得更高权重。", panes: ["仿真画面", "一路特征 x", "注意力权重 w"], note: "演示用特征取自画面的灰度与低饱和度响应，并减去局部均值以突出动物大小的目标；权重按公式逐帧计算。μ、σ² 为该通道的均值与方差。" }
    },
    ego: {
      rig: {
        pick: "选择传感层", whole: "全身", wholeNote: "六层感知总览", wholeCaption: "数字孪生总览。选择任一传感层，画面切换至对应设备的特写。",
        parts: ["RealSense ×1 · D405 ×2", "Vive Tracker 3.0 ×3", "Quest 3S", "数据手套 · sEMG · 面捕", "16 麦环形阵列", "掌压薄膜 · 霍尔臂环"],
        captions: ["头部 RealSense 与双腕 D405：第一视角 RGB-D 与手部近距离深度。", "胸部与双腕共三个 Vive Tracker，提供 6DoF 位姿；坐标轴随身体运动。", "Quest 3S 记录头显位姿与交互事件；视线指向下一个目标。", "数据手套、前臂 sEMG 与面捕：手部姿态与肌电信号。", "头顶 16 麦环形阵列：15 路有效，1 路受损。", "掌压薄膜与霍尔臂环：抓握时压力与前臂形变同步上升。"]
      },
      arch: {
        figure: "OmniEgo 上半身传感器位置，MuJoCo 渲染", host: "x86 采集主机", hint: "点击任一链路或主机模块，查看接入方式。",
        devices: ["RealSense · D405 ×2", "Vive Tracker ×3", "Quest 3S", "手套 · sEMG · 面捕", "16 麦阵列", "掌压 · 霍尔臂环"],
        links: ["USB 3", "无线", "待核", "待核", "待核", "待核"], modules: ["采集进程", "统一时间服务", "容错记录", "NVMe 4 TB"], note: "V1.2 方案（2026.09）；虚线为待核接口。"
      },
      time: { alt: "示意动画：六路数据流的共同事件在各自时钟下错开，映射到主机时钟后对齐", legend: "圆点为同一事件在各路数据中的时间戳，竖线为主机时刻。" }
    },
    mimic: ["G1 部署", "A3U 模型", "碰撞与足部", "动作重定向", "策略仿真", "稳定性调试", "PICO 遥操作"]
  };
  en.detail = {
    undergrad: {
      run: {
        title: "Six blocks, two laps, one run", chip: "REAL · Thesis robot",
        intro: "A QR code sets the pick order for each lap, and the robot takes it from there. The log follows the video, so click any step to jump to it.",
        code: "Task code", codeNote: "1 red · 2 green · 3 blue", boardAlt: "Where the six blocks are as the video plays: turntable, on-board tray, rough zone and finishing zone",
        zones: ["Turntable", "On-board tray", "Rough zone", "Finishing zone (upper / lower)"],
        steps: [
          { title: "Leave the start zone", copy: "Off to find the QR code." },
          { title: "Read the task code", copy: "Red-green-blue, then red-blue-green. That is the whole brief." },
          { title: "Pick from the turntable", copy: "It checks each colour and loads three blocks in order." },
          { title: "Line up at the rough zone", copy: "The camera finds the rings and the chassis corrects its offset." },
          { title: "Place, then reload", copy: "Each block goes on its own colour, then back on the tray." },
          { title: "Stack on the upper level", copy: "A wrinkled ring sticker makes this alignment the slowest of the run." },
          { title: "Lap two: pick again", copy: "Back to the turntable for red, blue, green." },
          { title: "Lap two: place and reload", copy: "Uneven floor tilts the robot, so it lines up again before placing." },
          { title: "Stack on the lower level", copy: "Clean rings, quick alignment, three blocks down." },
          { title: "Drive home", copy: "The lift folds down and the robot parks where it started." }
        ],
        note: "Steps and block positions were read off the video."
      },
      system: {
        title: "Who does what", feedback: "in position", links: ["frames", "offset", "motion", "drive"],
        nodes: [{ title: "Camera", copy: "Looks ahead" }, { title: "Raspberry Pi · OpenCV", copy: "Reads codes and colours, locates the target" }, { title: "Serial link", copy: "Carries results and motion commands" }, { title: "STM32", copy: "Runs the chassis and arm motion" }, { title: "Actuators", copy: "Chassis, lift, arm and gripper" }]
      },
      aim: {
        title: "Lining up with the rings", chip: "ILLUSTRATION", nudge: "Knock it off centre", moving: "correcting", done: "inside tolerance, block down", axisX: "control step", axisY: "offset from centre",
        alt: "Illustration: the offset between ring centre and gripper shrinks until the block can be placed",
        intro: "The robot arrives a little off. The camera finds the rings, the offset goes back to the chassis, and the block goes down once the two line up."
      }
    },
    tower: {
      sim: { title: "From a drone frame to an alert", intro: "A simulated flight with detections drawn live. Flip the switch to see what rocks and fallen logs did to the detector before the hard-example rounds.", chip: "SIM · illustration, not project data", before: "Before", after: "After", herd: "elephants", false: "false alarms" },
      pipe: {
        title: "Training rounds and the edge box", intro: "Whatever fooled the model in the field went back into training, and the next version went back on the edge device.", rows: ["Train", "Deploy"], links: ["weights", "misses and false alarms"],
        nodes: [{ title: "Data", copy: "Clean, label and split the aerial data" }, { title: "YOLOv11 + SimAM", copy: "Add the attention block and retune" }, { title: "Augment", copy: "Vary light, scale and occlusion" }, { title: "Hard examples", copy: "Collect false alarms and misses" }, { title: "Drone video", copy: "Live stream from the air" }, { title: "Edge inference", copy: "Run within a tight compute budget" }, { title: "Alert", copy: "Report position and confidence" }, { title: "Field check", copy: "Compare with live video and pilots" }]
      },
      simam: { title: "What SimAM actually computes", intro: "SimAM is parameter-free. It scores every position by how far it sits from its channel's mean, so whatever stands out gets more weight.", panes: ["Simulated frame", "one feature channel x", "attention weight w"], note: "The demo channel responds to grey, low-saturation pixels with the local average subtracted, so animal-sized blobs stand out. Weights are computed from the formula on every frame. μ and σ² are the channel's mean and variance." }
    },
    ego: {
      rig: {
        pick: "Choose a sensing layer", whole: "Whole rig", wholeNote: "all six layers", wholeCaption: "The digital twin, fully dressed. Pick a layer to get a close-up of its hardware.",
        parts: ["RealSense ×1 · D405 ×2", "Vive Tracker 3.0 ×3", "Quest 3S", "gloves · sEMG · face capture", "16-mic ring array", "palm film · Hall arm band"],
        captions: ["Head RealSense and two wrist D405s: first-person RGB-D plus close-up depth at the hands.", "Three Vive Trackers on the chest and wrists give 6DoF poses; the axes ride along with the body.", "The Quest 3S logs head pose and interaction events; the gaze ray points at the next target.", "Gloves, forearm sEMG and face capture: hand pose and muscle activity.", "The 16-mic ring above the head: 15 channels worked and one was damaged.", "Palm film and Hall-effect arm band: pressure and muscle bulge rise together on each grasp."]
      },
      arch: {
        figure: "Sensor positions on the upper body, rendered in MuJoCo", host: "x86 capture host", hint: "Click a link or a host module to see how it connects.",
        devices: ["RealSense · D405 ×2", "Vive Tracker ×3", "Quest 3S", "gloves · sEMG · face", "16-mic array", "palm film · Hall band"],
        links: ["USB 3", "wireless", "to confirm", "to confirm", "to confirm", "to confirm"], modules: ["Capture processes", "Shared time service", "Fault-tolerant recording", "NVMe, 4 TB"], note: "V1.2 plan, September 2026; dashed links were still to be confirmed."
      },
      time: { alt: "Illustration: shared events sit at different times on six device clocks and line up once mapped to the host clock", legend: "Each dot is the same event as stamped by one stream; vertical lines are host time." }
    },
    mimic: ["G1 deployment", "A3U model", "Collision + feet", "Retargeting", "Policy in sim", "Stability", "PICO teleop"]
  };
  Object.assign(zh.ego.arch, { intro: "六条链路进入一台 x86 采集主机，由统一时间服务与会话管理协调记录。" });
  Object.assign(en.ego.arch, { intro: "Six links feed one x86 host, which keeps the clock, the session and the recordings in order." });
  zh.undergrad.spec = [{ value: "STM32", label: "运动控制" }, { value: "树莓派", label: "OpenCV 视觉" }, { value: "2 圈 · 6 块", label: "单次任务" }, { value: "4 分 54 秒", label: "真机全程录像" }, { value: "2024", label: "优秀毕业设计" }];
  en.undergrad.spec = [{ value: "STM32", label: "Motion control" }, { value: "Raspberry Pi", label: "OpenCV vision" }, { value: "6 blocks", label: "Two laps per run" }, { value: "4:54", label: "Full run on video" }, { value: "2024", label: "Outstanding thesis" }];
  zh.tower.spec[3] = { value: "边缘端", label: "模型部署" };
  zh.home.path.stops[5].start = en.home.path.stops[5].start = "2026.11";
  zh.humanoid.sync = { all: "三路同屏", zed: "第一视角", pose: "人体姿态", g1: "G1 与五指手", focus: "放大", chain: ["PICO + ZED Mini", "人体姿态", "动作重定向", "G1 + Fourier"] };
  en.humanoid.sync = { all: "All three", zed: "Head camera", pose: "Human pose", g1: "G1 and hand", focus: "Enlarge", chain: ["PICO + ZED Mini", "Human pose", "Retargeting", "G1 + Fourier"] };
  zh.home.path.panes.s6role = "科研实习"; en.home.path.panes.s6role = "Research intern";
  zh.home.path.panes.s2sim = "无人机亚洲象检测"; en.home.path.panes.s2sim = "Elephant detection from a drone";


  /* ---------- Round 14: one-screen cards, exploded RPO, one moment on six clocks, arms you can push. No formulas. ---------- */
  const joints = {
    zh: ["髋偏航", "髋横滚", "髋俯仰", "膝", "踝俯仰", "踝横滚", "腰偏航", "肩俯仰", "肩横滚", "肩偏航", "肘俯仰", "肘偏航"],
    en: ["hip yaw", "hip roll", "hip pitch", "knee", "ankle pitch", "ankle roll", "waist yaw", "shoulder pitch", "shoulder roll", "shoulder yaw", "elbow pitch", "elbow yaw"]
  };
  zh.r14 = { on: {
      note: "电压与关节偏差数值为示意。电脑键盘的 X、A、B 键可代替手柄。", alt: "吊架上的 RPO 仿真画面，随操作变化", pad: "手柄",
      count: "第 {n} 步 / 共 9 步", waiting: "等待操作", next: "下一步：", restart: "从头再来", demo: "演示这一步", hold: "按住充电",
      ankles: ["左脚踝连杆", "右脚踝连杆"], loose: "待紧固", torqued: "已紧固", joints: ["左肘 +35°", "右膝 +34°"], devLabel: "各关节与默认角度的偏差", guide: "肢体姿态", rope: "吊绳", pull: "下拉", feet: ["左脚承重", "右脚承重"],
      do: ["按住充电按钮，将电压提升至 50 V 以上。", "点击画面中的两处脚踝连杆，逐一拧紧。", "按下手柄中央的 Home 键，与接收器配对。", ["按 X 键使能，指示灯由红变绿。", "再按一次 X，确认电机可以失能。", "第三次按 X，重新使能。"], "点击画面中标出的关节，重新标零。", ["在机器人身上横向拖动，将肢体摆到接近零位。", "姿态已接近零位，按 A 键复位。"], "向下拖动画面右侧的手柄，放下吊绳。", ["沿边缘转动左右摇杆，各转满一圈。", "按压 LT 与 RT，各两次。"], "推理节点已就绪，按 B 键启动策略。"],
      did: ["电压正常，可以上电。", "两侧连杆均已紧固。", "手柄已配对，电机指示灯为红色。", "23 个电机全部使能。", "全部关节回到默认角度附近。", "复位完成，机器人保持零位姿态。", "双脚踩实，左右承重均匀。", "摇杆与扳机已清零。"],
      running: "策略运行中，按 X 可随时失能。", stopped: "电机已失能，由吊绳承重。按 X 重新使能。", again: "已重新使能，按 B 再次启动策略。", finished: "motion: finished", ended: "动作已完成，按 B 可再次启动。", wrong: "{k} 键用于第 {n} 步“{t}”，请先完成当前步骤。"
    },
    
    joints: joints.zh,
    explode: { open: "拆开", close: "合上", range: "拆解程度", alt: "RPO 官方模型的 24 个部件，可拆开与合拢", hint: "拖动滑块拆开机器人，点击部件查看对应的电机。", chain: ["RDK X5", "三合一供电板", "个电机"], source: "部件网格取自 RoboParty 官方模型，MuJoCo 渲染。机器人左侧位于画面右侧。" },
    stages: [
      { copy: "全队按手册分段装配，左右腿组件镜像安装，随后固定线材、急停按钮与充电口。螺丝先对准孔位，再按对角线顺序锁紧。", facts: [["结构件", "CNC 加工"], ["外观件", "3D 打印"], ["装配顺序", "腿部 → 髋部 → 腰部 → 手臂"], ["防松处理", "螺纹末端涂螺纹胶"]] },
      { copy: "用达妙调试工具经 USB 转 CAN 逐个写入电机编号，再逐一检查使能与失能状态，最后配置 IMU 并核对姿态输出。", facts: [["电机编号", "0x01–0x17，共 23 个"], ["指示灯", "绿灯使能，红灯失能"], ["供电", "48 V"], ["IMU", "六轴 VRU 模式，500 Hz"]] },
      { copy: "主控经供电板上的四路 USB 转 CAN 连接全身电机，IMU 与手柄接收器直接接入主控。CAN 端口以 UV 胶加固，防止运动中脱落。", facts: [["主控", "RDK X5，Ubuntu 22.04"], ["通信", "ROS 2 Humble，FastDDS"], ["总线", "can0–can3 开机自动启用"], ["部署进程", "实时优先级 98"]] },
      { copy: "机器人悬挂在吊架上，用销钉固定手臂与腿部零位，腰部转至限位块处。逐个核对关节零位，偏差过大的关节重新标零，最后拆除销钉。", facts: [["手臂销钉", "18 mm"], ["腿部销钉", "22 mm"], ["标定脚本", "set_zero.py"], ["核对顺序", "关节 1 → 23"]] },
      { copy: "我使用官方训练框架训练动作跟踪策略，在 MuJoCo 中完成 sim2sim 验证后导出模型，再部署到真机运行。", facts: [["训练框架", "Isaac Lab，roboparty_train"], ["参考动作", "奶龙捧腹大笑"], ["仿真验证", "MuJoCo sim2sim"], ["端侧推理", "ONNX Runtime，RDK X5"]] }
    ],
    alts: ["郭阳溢与现场嘉宾手持组装好的 RPO 躯干", "MuJoCo 动画：23 个电机逐个上线，随后显示躯干姿态", "组装工作台上的 RPO 零件与工具", "RPO 悬挂在安全吊架上，团队在旁调试", "郭阳溢在笔记本电脑上训练并部署策略"],
    live: { title: "现场：奶龙捧腹大笑", intro: "策略部署到 RPO 后的现场录像。机器人捧腹、后仰、弯腰，三次大笑后站直并比出手势，周围的参与者随之鼓掌。", chip: "REAL · DDC 2026 现场", alt: "RPO 在活动现场完成捧腹大笑动作，参与者围在四周", steps: ["参考动作", "关节轨迹", "Isaac Lab 训练", "MuJoCo 验证", "ONNX 导出", "真机运行"], walk: "RPO 在地面行走，团队随行保护", group: "RoboParty 创造营合影" },
    rig: { title: "六层感知，接入一台主机", intro: "选择任一传感层，画面显示设备在身体上的位置，下方显示该层数据进入采集主机的路径。", micro: "传感层与接入方式", all: ["六层传感器", "视觉、动作、声音与触觉同时采集"], allLinks: ["六条接入链路", "有线、无线与厂商接收端"], host: ["x86 采集主机", "统一时间服务、容错记录、NVMe 存储"], heads: ["传感器", "接入", "主机"] },
    moment: { title: "手碰到方块的一瞬间", intro: "相机、手套、肌电与压力传感会各自记下这一次接触。各设备的时钟快慢不同，记录的时间因此错开；统一到主机时钟后，六路数据回到同一时刻。", raw: "各自的时间", mapped: "统一到主机", readRaw: "同一次接触，六个不同的时间", readMapped: "同一次接触，同一个时刻", contact: "接触", alt: "示意动画：六路传感数据对同一次接触的记录先错开，统一到主机时钟后对齐", note: "偏移数值为示意，动画为 MuJoCo 数字孪生。" },
    follow: { alt: "MuJoCo 中回放真机记录的关节数据", tabs: ["滤波", "插值", "跟随"], pairs: [["手部原始输入", "滤波后的输入"], ["更新的目标点", "连续的运动指令"], ["运动指令", "机械臂实际位置"]], copy: ["人手操作会带来抖动。半透明机械臂按原始输入运动，实体机械臂按滤波后的输入运动，轨迹更平稳。", "主臂的目标按固定间隔更新。在线插值把离散目标连成连续指令，机械臂因此能够平滑过渡。", "实体机械臂为真机的实际关节位置，与指令之间存在小幅滞后，前瞻补偿用于减小这一滞后。"], curve: "关节 2 角度", note: "关节数据来自一次真机运行记录，在 MuJoCo 中回放；机械臂的起始姿态为示意。" },
    push: { title: "推一下机械臂", hint: "按住机械臂末端向左或向右拖动，松手后观察回弹。", soft: "柔", mid: "适中", stiff: "硬", force: "推力", group: "刚度", alt: "FR3 机械臂在外力作用下偏移并回到原位", say: { soft: "刚度较低：轻推即产生明显位移，回位缓慢。", mid: "刚度适中：能够顺应外力，松手后平稳回位。", stiff: "刚度较高：位移很小，迅速回到原位。" }, chip: "可拖动 · 示意" },
    pull: { title: "主臂推，从臂碰", hint: "向右拖动绿色手柄，直到从臂碰到方块。", range: "手柄位置", leader: "主臂", follower: "从臂", free: "自由运动：从臂跟随主臂。", touch: "从臂已接触方块，阻力传回主臂手柄。", alt: "两台 2-DoF 机械臂：主臂带动从臂，从臂接触方块后阻力传回主臂", chip: "可拖动 · 示意" }
  };
  en.r14 = { on: {
      note: "Voltage and joint offsets are illustrative. X, A and B on your keyboard work too.", alt: "Simulated RPO on its gantry, reacting to each action", pad: "Gamepad",
      count: "Step {n} of 9", waiting: "waiting for you", next: "Next: ", restart: "Start over", demo: "Show me", hold: "Hold to charge",
      ankles: ["Left ankle linkage", "Right ankle linkage"], loose: "loose", torqued: "torqued", joints: ["Left elbow +35°", "Right knee +34°"], devLabel: "Offset from default angle, per joint", guide: "Limb pose", rope: "Hoist", pull: "Pull", feet: ["Left foot load", "Right foot load"],
      do: ["Hold the charger until the pack is above 50 V.", "Click both ankle linkages to torque them down.", "Press Home, in the middle of the gamepad.", ["Press X. Twenty-three LEDs should turn green.", "Press X again and check they all turn red.", "One more X to wake it back up."], "Two joints disagree with everyone else. Click the marked one to re-zero it.", ["Drag across the robot to ease its limbs towards zero.", "Close enough. Press A to reset."], "Drag the handle on the right to lower the hoist.", ["Run both sticks around the rim, one full lap each.", "Tap LT and RT, twice each."], "The inference node is up. Press B."],
      did: ["Pack is healthy. Ready for power.", "Both linkages are tight.", "Paired. The motor LEDs are red.", "All 23 motors are awake.", "Every joint is back near its default.", "Reset done, holding the zero pose.", "Both feet flat, weight shared evenly.", "Sticks and triggers are clean."],
      running: "Policy running. X stops it at any moment.", stopped: "Motors off, the rope has it. Press X to enable again.", again: "Enabled. Press B for another go.", finished: "motion: finished", ended: "Good laugh. Press B for another.", wrong: "{k} belongs to step {n}, {t}. Finish this one first."
    },
    
    joints: joints.en,
    explode: { open: "Take it apart", close: "Put it back", range: "How far apart", alt: "The 24 parts of the official RPO model, pulled apart and put back together", hint: "Drag the slider to take the robot apart, then click a part to meet its motors.", chain: ["RDK X5", "3-in-1 power board", "motors"], source: "Meshes from RoboParty's official model, rendered in MuJoCo. The robot's left is on your right." },
    stages: [
      { copy: "The whole team built it by the book, mirroring the left and right legs, then tied down the cables, the e-stop and the charging port. Every screw got lined up first and tightened crosswise after.", facts: [["Frame", "CNC-machined"], ["Shell", "3D-printed"], ["Order", "legs → hips → waist → arms"], ["Screws", "threadlocker on every tip"]] },
      { copy: "Out of the box, all the motors answer to the same name. We gave each one its own ID over USB-to-CAN, checked that it would switch on and off, then set up the IMU.", facts: [["Motor IDs", "0x01–0x17, all 23"], ["Lights", "green enabled, red disabled"], ["Supply", "48 V"], ["IMU", "6-axis VRU mode, 500 Hz"]] },
      { copy: "Four USB-to-CAN lines on the power board reach every motor, while the IMU and gamepad go straight to the controller. UV glue keeps the CAN plugs in place once the robot starts moving.", facts: [["Controller", "RDK X5, Ubuntu 22.04"], ["Middleware", "ROS 2 Humble, FastDDS"], ["Buses", "can0–can3, up at boot"], ["Process", "real-time priority 98"]] },
      { copy: "With the robot hanging from a gantry, pins held the arms and legs at zero and the waist turned to its stop. We checked the joints one by one, re-zeroed the ones that had wandered, and pulled the pins.", facts: [["Arm pins", "18 mm"], ["Leg pins", "22 mm"], ["Script", "set_zero.py"], ["Checked", "joint 1 → 23"]] },
      { copy: "I trained the motion-tracking policy on the official stack, checked it in a second simulator, exported it and put it on the robot. The robot laughed. So did we.", facts: [["Training", "Isaac Lab, roboparty_train"], ["Reference", "Nailong belly-laugh"], ["Sim2sim", "MuJoCo"], ["On board", "ONNX Runtime, RDK X5"]] }
    ],
    alts: ["Yangyi Guo and a guest holding the assembled RPO torso", "MuJoCo animation: 23 motors come online one by one, then the torso attitude is shown", "RPO parts and tools on the assembly table", "RPO hanging from its safety gantry while the team works on it", "Yangyi Guo training and deploying the policy on a laptop"],
    live: { title: "Live: the belly-laugh", intro: "The policy on the real RPO. It holds its belly, leans back, folds over, does that three times, straightens up and throws a gesture. The room clapped, which is more than most of my code gets.", chip: "REAL · live at DDC 2026", alt: "RPO performing the belly-laugh at the event with participants gathered around", steps: ["Reference motion", "Joint trajectory", "Isaac Lab training", "MuJoCo check", "ONNX export", "Real robot"], walk: "RPO out for a walk, team in close attendance", group: "RoboParty creator camp group photo" },
    rig: { title: "Six sensing layers, one capture host", intro: "Pick a layer. The clip shows where it sits on the body, and the strip below shows how its data gets to the host.", micro: "Layers and links", all: ["Six sensor layers", "sight, motion, sound and touch, all at once"], allLinks: ["Six links in", "wired, wireless and vendor receivers"], host: ["x86 capture host", "shared time service, fault-tolerant recording, NVMe"], heads: ["Sensor", "Link", "Host"] },
    moment: { title: "The instant a hand meets a block", intro: "Cameras, gloves, muscle sensors and pressure film all write down the same touch. Their clocks run at slightly different speeds, so they write down different times. Moved onto the host clock, all six agree.", raw: "Own clocks", mapped: "Host clock", readRaw: "one touch, six different times", readMapped: "one touch, one time", contact: "contact", alt: "Illustration: six sensor streams record the same contact at different times, then line up on the host clock", note: "Offsets are illustrative. The clip is the MuJoCo digital twin." },
    follow: { alt: "Joint data recorded on the real arm, replayed in MuJoCo", tabs: ["Filtering", "Interpolation", "Tracking"], pairs: [["Raw hand input", "Filtered input"], ["Updated targets", "Continuous command"], ["Command", "Where the arm really was"]], copy: ["Human hands shake. The see-through arm follows the raw input; the solid one follows the filtered version and looks a lot calmer.", "New targets arrive in steps. Online interpolation joins them into one continuous command, so the arm glides through the gaps.", "The solid arm is where the real joints actually were. It trails the command slightly, and look-ahead compensation is there to shrink that gap."], curve: "Joint 2 angle", note: "Joint data comes from one recorded run on the real arm, replayed in MuJoCo; the starting pose is illustrative." },
    push: { title: "Give the arm a push", hint: "Grab the end of the arm, drag it left or right, then let go.", soft: "Soft", mid: "Medium", stiff: "Stiff", force: "Push", group: "Stiffness", alt: "An FR3 arm yielding to a push and returning", say: { soft: "Low stiffness: a light push moves it a long way, and it takes its time coming back.", mid: "Medium stiffness: it gives a little, then settles back.", stiff: "High stiffness: it barely moves and snaps straight back." }, chip: "Drag me · illustration" },
    pull: { title: "Push here, feel it there", hint: "Drag the green handle to the right until the other arm meets the block.", range: "Handle position", leader: "Leader", follower: "Follower", free: "Free motion: the follower copies the leader.", touch: "The follower has met the block, and the leader handle pushes back.", alt: "Two 2-DoF arms: the leader drives the follower, and contact force returns to the leader handle", chip: "Drag me · illustration" }
  };

  // Homepage cards
  zh.home.projects.hook.rp0 = "36 小时完成整机组装，并训练其复现“奶龙捧腹大笑”动作的跟踪策略。";
  en.home.projects.hook.rp0 = "Thirty-six hours, a box of parts, and a humanoid that learned to laugh like Nailong.";
  zh.home.projects.rp0.parts = "从零件到策略上机"; zh.home.projects.rp0.meta = "DDC 2026 · RoboParty 创造营 · 2026.12.05–07";
  en.home.projects.rp0.meta = "DDC 2026 · RoboParty camp · 2026.12.05–07";
  zh.projects.rp0Copy = "RPO（Roboto Origin）是 RoboParty 开源的双足人形机器人。全队在 36 小时内依次完成结构装配、23 个电机的编号与接线、IMU 与主控配置、零位标定和吊架保护下的上电检查，随后在真机上运行动作跟踪策略。策略使用官方训练框架训练，经 MuJoCo 验证后部署到板载主控。";
  en.projects.rp0Copy = "RPO (Roboto Origin) is RoboParty's open-source biped. In 36 hours the team bolted it together, wired and numbered 23 motors, set up the IMU and controller, zeroed every joint and powered it up on a safety gantry. The policy was trained on the official stack, checked in MuJoCo and moved onto the onboard computer, where it laughed on cue.";
  zh.home.projects.role.rp0 = "参与整机组装，负责动作跟踪策略的训练与真机部署。";
  en.home.projects.role.rp0 = "Built the robot with the rest of the team; trained the policy and got it running on the hardware.";
  zh.home.projects.facts.rp0 = ["从一箱零件到策略在真机上运行", "个关节电机，由四路 CAN 总线实时控制", "身高，整机重 34 kg，主控为 RDK X5"];
  en.home.projects.facts.rp0 = ["from a box of parts to a policy on hardware", "joint motors on four CAN buses", "tall and 34 kg, with an RDK X5 on board"];
  zh.home.projects.facts.humanoid = ["条原始示范，人体动作与 RGB 重采样到同一时间线", "训练时间线，写入 HDF5 后在 G1 上同步回放检查", "自由度 A3U，完成模型、碰撞体与位置控制接口适配"];
  en.home.projects.facts.humanoid = ["raw episodes, with body motion and RGB resampled onto one timeline", "training timeline, stored as HDF5 and replayed on a G1 model in MuJoCo to check it", "DoF on A3U, after adapting its model, collision shapes and control interface"];
  zh.home.projects.cta = "看完整过程"; en.home.projects.cta = "See the full story";
  zh.home.projects.pv.closeup = "手部与肌电特写"; en.home.projects.pv.closeup = "Hands and sEMG up close";
  zh.home.projects.pv.a3u = "A3U 策略仿真"; en.home.projects.pv.a3u = "A3U policy in sim";
  zh.home.projects.pv.walk = "DDC 2026 现场"; en.home.projects.pv.walk = "On site, DDC 2026";
  zh.home.projects.pv.storyboard = "生成的故事分镜"; en.home.projects.pv.storyboard = "A generated storyboard frame";
  zh.home.projects.rp0.altWalkFull = zh.r14.live.walk; en.home.projects.rp0.altWalkFull = en.r14.live.walk;

  // Formulas out, plain sentences in
  const swap = (tree, path, from, to) => { const keys = path.split("."), last = keys.pop(), node = keys.reduce((o, k) => o[k], tree); const text = node[last].replace(/\u00a0/g, " "); if (!text.includes(from)) console.warn("copy swap missed", path); node[last] = text.replace(from, to); };
  swap(zh, "projects.egoCopy", "各设备时钟通过 t = a·d + b 线性映射到主机单调时钟", "各设备的时间戳统一到主机时钟");
  swap(en, "projects.egoCopy", "Each device clock maps to the host's monotonic clock through t = a·d + b, with", "Every timestamp moves onto one host clock, with");
  swap(zh, "ego.lead", "各设备时钟通过 t = a·d + b 映射到主机单调时钟", "各设备的时间戳统一到主机时钟");
  swap(en, "ego.lead", "Each device clock maps to the host's monotonic clock through t = a·d + b, with", "Every timestamp moves onto one host clock, with");
  zh.ego.time.howCopy = "以主机时钟为基准，为每台设备估计快慢与偏移并持续修正。原始设备时间与接收时间同时保留，设备重连后重新估计。";
  en.ego.time.howCopy = "The host clock is the reference. Each device gets its drift and offset estimated and corrected, the raw timestamps stay on file, and a reconnect means estimating again.";
  zh.ego.time.mappedReadout = zh.r14.moment.readMapped; en.ego.time.mappedReadout = en.r14.moment.readMapped;
  zh.ego.power.items[0].copy = "按平均功耗与 4 小时时长核算电池容量并留出余量，再依据峰值电流与温升修正；每一路配 BMS、保险和限流。";
  en.ego.power.items[0].copy = "The battery is sized for four hours at average load, plus headroom, then checked against peak current and heat. Every branch gets a BMS, a fuse and a current limit.";
  zh.ego.archx.host[1].copy = "以主机时钟为基准，为每台设备修正快慢与偏移；保留原始时间与接收时间，设备重连后重新估计。";
  en.ego.archx.host[1].copy = "The host clock is the reference; each device is corrected for drift and offset. Raw and receive times are kept, and reconnects trigger a fresh estimate.";
  zh.ego.archx.power.copy = zh.ego.power.items[0].copy; en.ego.archx.power.copy = en.ego.power.items[0].copy;
  Object.assign(zh.home.path.stops[4], { value: "6 → 1", label: "六路数据的时间戳统一到一个主机时钟", toc: "六路数据，一个时钟" });
  Object.assign(en.home.path.stops[4], { value: "6 → 1", label: "six streams, one host clock", toc: "Six streams, one clock" });
  Object.assign(zh.detail.tower.simam, { title: "SimAM：让突出的目标获得更高权重", panes: ["仿真画面", "一路特征", "注意力权重"], note: "演示用特征取自仿真画面。与周围差异越大的位置权重越高，该模块不增加网络参数。" });
  Object.assign(en.detail.tower.simam, { title: "SimAM: pay attention to whatever stands out", panes: ["Simulated frame", "one feature channel", "attention weight"], note: "The demo channel comes from the simulated frame. The more a spot differs from its surroundings, the more weight it gets, and the block adds zero parameters." });

  // Thesis: self-developed, standard parts purchased
  zh.undergrad.lead = "该机器人为我的本科毕业设计，整机自主研发，电机、舵机、控制板与相机等标准件外购。我完成了机械结构设计，并将 STM32 运动控制与树莓派上的 OpenCV 视觉整合为一套系统。机器人依次完成二维码与颜色识别、目标定位、抓取、搬运、放置与自主返回。该设计获评 2024 年优秀毕业设计。";
  en.undergrad.lead = "My undergraduate thesis was a robot I developed from scratch, buying only standard parts such as motors, servos, boards and cameras. I designed the mechanism and tied STM32 motion control to OpenCV vision on a Raspberry Pi. It reads a QR code, finds the right block by colour, picks it up, carries it, sets it down on target and drives itself home. It was rated an outstanding thesis in 2024, which was a kind way to treat my first robot.";
  [["双摄像头", "一路读取二维码，一路识别物块颜色与靶心圆环"], ["树莓派 · OpenCV", "按颜色阈值识别物块，检测圆环并计算偏差"], ["串口通信", "传递识别结果与运动指令"], ["STM32", "控制步进电机与舵机的动作时序"], ["执行机构", "四轮步进底盘、转盘料仓、同步带升降与舵机夹爪"]].forEach(([title, copy], i) => Object.assign(zh.detail.undergrad.system.nodes[i], { title, copy }));
  [["Two cameras", "One reads the QR code, one watches blocks and rings"], ["Raspberry Pi · OpenCV", "Picks blocks by colour, finds the rings, works out the offset"], ["Serial link", "Carries results and motion commands"], ["STM32", "Times every stepper and servo move"], ["Actuators", "Four-stepper chassis, turntable, belt lift and servo gripper"]].forEach(([title, copy], i) => Object.assign(en.detail.undergrad.system.nodes[i], { title, copy }));
  zh.manipulation.signalsTitle = "从手的输入到机械臂的动作"; en.manipulation.signalsTitle = "From a shaky hand to a steady arm";
  zh.manipulation.signalsIntro = "主从遥操作的数据依次经过滤波、插值与执行三个环节。下方用真机记录的关节数据回放机械臂，逐一对比各环节前后的差别。";
  en.manipulation.signalsIntro = "The operator's motion passes through three stages on its way to the arm: filter, interpolate, execute. Here each one is replayed on an arm, using joint data recorded on the real robot.";
  swap(zh, "manipulation.recordingsNote", "下方信号曲线来自独立运行记录", "下方的回放来自另一次运行记录");
  swap(en, "manipulation.recordingsNote", "the signal plots below come", "the replay below comes");

  const bundle = { shared, zh, en };
  if (typeof window !== "undefined") window.PORTFOLIO_V6 = bundle;
  if (typeof module !== "undefined") module.exports = { PORTFOLIO_V6: bundle };
})();
