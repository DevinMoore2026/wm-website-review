/* Simplified Chinese / English language layer for visible website copy. */
(function () {
  const TEXT = {
    '霍曼人智能供暖 · 无锡霍曼智能环境科技有限公司': 'WarmManHeating · Wuxi Homan Intelligent Environment Technology Co., Ltd.',
    '霍曼人智能供暖 · B2B 工业供应链中枢': 'WarmManHeating · B2B Industrial Supply Chain Hub',
    '霍曼人智能供暖 · 智能宠物温控生活馆': 'WarmManHeating · Smart Pet Comfort Studio',
    '霍曼人智能供暖 · 客户行动中心': 'WarmManHeating · Action Center',
    'B2B 工业枢纽': 'B2B Industrial Hub',
    '柔性供暖方案': 'Flexible Heating Solutions',
    'B2C 宠物科技': 'B2C Pet Comfort',
    '联系我们': 'Contact',
    '技术源头与交付': 'Technology & Delivery',
    '申请技术体验盒': 'Request Tech Kit',
    '智能宠物科技': 'Smart Pet Comfort',
    '城市合伙人申请': 'City Partner Application',
    '返回 B2B 枢纽': 'Back to B2B Hub',
    '返回 B2C 生活馆': 'Back to B2C Studio',
    '主页': 'Home',

    'B2B 工业供应链 · 01': 'B2B Industrial Supply Chain · 01',
    '大中华区独家总代理': 'Greater China Sole Master Agent',
    '工业供应链中枢': 'Industrial Supply Chain Hub',
    'PTC-Circ™ 分子级物理自适应控温技术': 'PTC-Circ™ Molecular Physical Adaptive Heating Technology',
    '精密控温': 'Precision Control',
    '工业良率': 'Industrial Yield',
    '无锡现货发货': 'Wuxi Stock Dispatch',
    '面向高端床品、功能服装、汽车内饰与热疗应用': 'For premium bedding, functional apparel, automotive interiors and thermal therapy applications',
    '加热线材与原材料供应，不生产消费端电热毯成品': 'Heating wire and raw-material supply only; no consumer electric blanket manufacturing',
    '无锡现货仓 · 24H 发货 · 本地税票与技术支持': 'Wuxi stock warehouse · 24H dispatch · Local invoices and technical support',
    '进入工业供应链中枢': 'Enter Industrial Supply Chain Hub',
    'B2C · B2B2C 宠物温控生活馆 · 02': 'B2C · B2B2C Pet Comfort Studio · 02',
    '智能宠物': 'Smart Pet',
    '温控生活馆': 'Comfort Studio',
    '分子级物理自限温 · 城市合伙人通道': 'Molecular physical self-limiting heating · City partner channel',
    '安全事故': 'Safety Incidents',
    '毛利保障': 'Gross Margin Protection',
    '渠道回访': 'Channel Follow-up',
    '100% 物理自限温核心 · 不依赖笨重控制器': '100% physical self-limiting heating core · No bulky controller required',
    '防抓咬、防尿湿、整垫可洗，降低终端安全风险': 'Anti-bite, urine-resistant and washable mat design to reduce end-user safety risk',
    '城市合伙人申请 · 控价体系 · 40%+ 毛利保障': 'City partner application · Price-control system · 40%+ gross margin protection',
    '申请城市合伙人': 'Apply for City Partner',
    '进入宠物温控生活馆': 'Enter Pet Comfort Studio',
    '法律与运营独立声明': 'Legal and Operational Independence Notice',
    '无锡霍曼智能环境科技有限公司（WarmManHeating，霍曼人智能供暖）为中国本地合规主体，与 USA TC Company Global Portal': 'Wuxi Homan Intelligent Environment Technology Co., Ltd. (WarmManHeating) is a compliant local Chinese entity and is',
    '法律、税务与运营独立': 'legally, fiscally and operationally independent',
    '本地法人 · 本地税票 · 本地履约。': 'Local legal entity · Local invoices · Local fulfillment.',

    '授权源头与信任背书': 'Authorization Source & Trust Proof',
    'PTC-Circ™ Discovery Kit · 低阻力技术转化入口': 'PTC-Circ™ Discovery Kit · Low-friction Technical Conversion Entry',
    '先让研发团队摸到材料，再进入商务评估。': 'Let your R&D team touch the material before business evaluation.',
    '免费技术体验盒把 1m 实物线材、测试报告、压覆实测视频与联名吊牌样本一次送达，帮助 CTO、研发与采购在内部会议中快速完成第一轮技术判断。': 'The complimentary kit delivers a 1m wire sample, test reports, compression-test video and co-brand hangtag sample, helping CTO, R&D and procurement teams complete their first technical review quickly.',
    '免费申请 Discovery Kit': 'Request a Free Discovery Kit',
    '官方': 'Official',
    '授权': 'Seal',
    '大中华区独家总代理': 'Greater China Sole Master Agent',
    '技术与商务中枢': 'Technology & Commercial Hub',
    '本授权确认 ': 'This authorization confirms ',
    ' 为 VineHeat PTC-Circ™ 自适应控温技术在中国大陆、香港、澳门与台湾地区的独家总代理、制造交付伙伴与商务对接中枢。': ' as the exclusive master distributor, manufacturing delivery partner and commercial hub for VineHeat PTC-Circ™ adaptive heating technology across Mainland China, Hong Kong, Macau and Taiwan.',
    '正统授权源头 · 全球专利 · 本地合规': 'Official Authorization · Global Patents · Local Compliance',
    '大中华区独家总代理金质授权书': 'Greater China Sole Master Authorization',
    '本地税票 · 本地物流 · 本地技术支持': 'Local invoices · Local logistics · Local technical support',
    '利益冲突规避声明：': 'Conflict-of-interest avoidance statement:',
    '加热线材与原材料供应商': 'heating wire and raw-material supplier',
    '保障合作方终端市场竞争主权，不存在任何渠道竞争关系': 'protecting partners’ end-market ownership with no channel competition',
    '高端纺织品成分集成': 'Premium Textile Ingredient Integration',
    '赋能高端床品与家纺品牌': 'Empowering Premium Bedding and Home Textile Brands',
    '为高端床垫与家纺品牌提供核心热管理成分集成。': 'Providing core thermal-management ingredient integration for premium mattress and home textile brands.',
    '皮肤入睡黄金温区，适用于高端床品 OEM / ODM 采购集成。': 'the ideal skin-comfort sleep temperature zone for premium bedding OEM / ODM integration.',
    '传统方案 · 锯齿热曲线': 'Legacy System · Sawtooth Heat Curve',
    '传统开关式电热毯': 'Conventional On-off Electric Blanket',
    '危险 >45°C': 'Danger >45°C',
    '表面温差': 'Surface Delta',
    '环境温度波动': 'Ambient Temperature Swing',
    'VineHeat PTC-Circ™ · 10× 精密控温': 'VineHeat PTC-Circ™ · 10× Precision',
    'VineHeat PTC-Circ™ 自适应变频': 'VineHeat PTC-Circ™ Adaptive Modulation',
    '±0.3°C 微幅波动': '±0.3°C Micro-variance',
    '精度跃升': 'Precision Leap',
    '国内现货 · 24H 发货': 'Domestic Stock · 24H Dispatch',
    '在线激光外径连续校准 · 多层共挤 · 全流程 SPC 统计过程控制。': 'Inline laser OD calibration · Multi-layer co-extrusion · Full-process SPC statistical control.',
    '双体系质量认证': 'Dual Quality Systems',
    'ISO 9001 质量管理 + ISO 14001 环境管理双认证融合贯穿全生产流程。': 'ISO 9001 quality management and ISO 14001 environmental management systems throughout production.',
    '应用矩阵与实时模拟': 'Application Matrix & Live Simulation',
    '多学科应用矩阵 · 交互自限温实证': 'Multi-disciplinary Application Matrix · Interactive Self-limiting Proof',
    '从床品家纺到智能穿戴，从汽车内饰到 PTC 物理模拟实证 — VineHeat PTC-Circ™ 覆盖所有精密热管理应用场景。': 'From bedding and home textiles to smart apparel, automotive interiors and PTC physical simulation, VineHeat PTC-Circ™ covers precision thermal-management scenarios.',
    '高端床品 / 家纺': 'Premium Bedding / Home Textiles',
    'OEM/ODM 成分集成，32–34°C 皮肤黄金温区，打造医学级睡眠差异化。': 'OEM/ODM ingredient integration at the 32–34°C skin-comfort zone for clinically differentiated sleep products.',
    '智能穿戴 / 功能服装': 'Smart Wearables / Functional Apparel',
    '柔性圆形截面无硬梗感，适配加热内衣、专业运动恢复服装集成。': 'Flexible round-section wire with no hard ridge feel, suitable for heated base layers and recovery apparel.',
    '汽车内饰供应链': 'Automotive Interior Supply Chain',
    '座椅加热元件 OEM，PTC 自限温杜绝过热隐患，符合 AEC-Q200 可靠性。': 'Seat heating element OEM with PTC self-limiting protection and AEC-Q200 reliability alignment.',
    '物理自限温实证模拟': 'Physical Self-limiting Simulation',
    '点击下方故障按钮，实时观察 PTC 线材在异常折叠时的电流路径切换。': 'Click a fault scenario below to observe current-path switching under abnormal folding or overlap.',
    'PTC-Circ™ 故障场景交互模拟': 'PTC-Circ™ Fault Scenario Simulator',
    '实时': 'Live',
    '异常折叠': 'Abnormal Fold',
    '厚被覆盖': 'Heavy Overlap',
    '表面温度': 'Surface Temp',
    '电流负载': 'Current Load',
    '系统状态': 'System Status',
    '破坏性实测 · TC Bio-Heating Lab': 'Destructive Proof · TC Bio-Heating Lab',
    '独立测试': 'Independent Test',
    '30 秒全表面快速激活': '30s Full-surface Activation',
    '指标 01': 'Metric 01',
    '瞬时全面激活，30 秒达到 32–34°C 目标区间，全表面均匀无热点偏差。': 'Full-surface activation reaches the 32–34°C target zone within 30 seconds with uniform heat and no hot-spot deviation.',
    '覆盖高温压力测试': 'Covered High-temperature Stress Test',
    '指标 02': 'Metric 02',
    '传统 NTC 线材': 'Legacy NTC Wire',
    '起火风险': 'Fire Risk',
    '锁定 38°C · 物理自限': 'Locked at 38°C · Physical Self-limiting',
    '双层棉被压覆实测：传统线飙升突破 ': 'Covered-duvet compression test: conventional wire exceeds ',
    ' 危险阈值': ' danger threshold',
    '；PTC-Circ™ 由晶体结构在 ': '; PTC-Circ™ physically throttles at ',
    ' 物理断流': ' through crystal-structure current limitation',
    '，完全不依赖电子保护元件。': ', without relying on electronic protection components.',
    '成分品牌联名引擎 · Ingredient Co-Branding': 'Ingredient Co-branding Engine',
    '核心技术支持': 'Powered by',
    '高端羽绒暖冬四件套': 'Premium Down Warm Bedding Set',
    '智能温感记忆棉床垫': 'Smart Thermal Memory Foam Mattress',
    '功能型加热内衣系列': 'Heated Functional Base Layer Collection',
    '座椅加热元件集成': 'Seat Heating Element Integration',
    '核心行动': 'Primary Action',
    '申请联名集成蓝图 & 技术套件': 'Request Co-branded Integration Blueprint & Technical Kit',
    '申请联名集成蓝图与技术套件': 'Request Integration Blueprint & Technical Kit',
    '48H 无锡仓库顺丰发出 · 仅面向企业 R&D / 采购 / 产品管理决策者': '48H SF Express dispatch from Wuxi warehouse · For enterprise R&D / procurement / product decision-makers only',

    '精密温控集成 · OEM/ODM': 'Precision Heating Integration · OEM/ODM',
    '赋能高端床品品牌 · 10× 温控精度成分集成': 'Empowering Premium Bedding Brands · 10× Precision Heating Integration',
    '智能睡眠算法 · 4 阶段': 'Smart Sleep Algorithm · 4 Phases',
    '全周期智能睡眠 · 4 阶段自适应温度算法': 'Full-cycle Smart Sleep · 4-phase Adaptive Temperature Algorithm',
    'VineHeat 核心自适应算法精准对齐人体昼夜节律 — 入睡 · 恒温 · 深睡 · 唤醒四阶段全自动切换，无需用户手动调节。': 'VineHeat adaptive logic aligns with circadian rhythm across sleep onset, steady warmth, deep sleep and wake-up phases, with no manual adjustment required.',
    '阶段 01 · 22:00': 'Phase 01 · 22:00',
    '阶段 02 · 00:00': 'Phase 02 · 00:00',
    '阶段 03 · 03:00': 'Phase 03 · 03:00',
    '阶段 04 · 07:00': 'Phase 04 · 07:00',
    '入睡准备期': 'Sleep-onset Preparation',
    '恒温平衡期': 'Steady Warmth',
    '深睡午夜期': 'Deep-sleep Midnight',
    '自然唤醒期': 'Natural Wake-up',
    '快速升温至 32 → 34°C，全身肌肉放松，加速入眠。': 'Rapidly warms to 32 → 34°C to relax the body and accelerate sleep onset.',
    '33°C ± 0.3°C 精准恒温，分区独立调节。': 'Precise 33°C ± 0.3°C steady warmth with independent zone control.',
    '微调降温至 32°C ± 0.3°C，防止燥热踢被。': 'Subtly cools to 32°C ± 0.3°C to reduce overheating during deep sleep.',
    '适度回温至 33 → 34°C，温暖起床体感。': 'Gently returns to 33 → 34°C for a warm wake-up experience.',
    '表面温度 °C': 'Surface Temp °C',
    'NREM 深睡优化曲线': 'NREM Deep-sleep Optimized',
    '绿色供应链 · 成分品牌联名': 'Green Supply Chain · Ingredient Co-branding',
    '低碳变频能效曲线': 'Low-carbon Variable-power Energy Curve',
    'ESG 绿色制造': 'ESG Green Manufacturing',
    '节能节省': 'Energy Saving',
    '整夜耗电': 'Overnight Power Use',
    '绿色采购认证': 'Green Procurement Ready',
    '成分品牌联名引擎': 'Ingredient Co-branding Engine',
    '核心技术支持 · VineHeat™ PTC-Circ™': 'Powered by VineHeat™ PTC-Circ™',
    '支柱 01': 'Pillar 01',
    '支柱 02': 'Pillar 02',
    '支柱 03': 'Pillar 03',
    '核心线材精密供应': 'Precision Core Wire Supply',
    '结构排线方案设计': 'Heating Layout Design',
    '科技标签联合背书': 'Technology Label Co-endorsement',
    '申请联名集成蓝图': 'Request Co-branded Integration Blueprint',

    '极致安全守护': 'Extreme Safety Protection',
    '它们不会说话。': 'They cannot speak.',
    '我们用': 'We protect them with',
    '物理': 'physics',
    '守护。': '.',
    '100% 物理自限温核心': '100% Physical Self-limiting Heating Core',
    '不依赖笨重控制器，降低低温烫伤与起火隐患。PTC 晶体结构在体感超温时自动收缩电阻，从分子层级锁定安全温区。': 'No bulky controller required, reducing low-temperature burn and fire risks. The PTC crystal structure increases resistance when overheated and locks safety at the molecular level.',
    '防抓咬 · 防尿湿 · 整垫水洗': 'Anti-bite · Urine-resistant · Fully Washable',
    'Armor-Flex 军工级钢丝编织外壳，IPX5 全面防泼水，整垫机洗，从根源杜绝抓咬漏电与尿湿起火三类核心风险。': 'Armor-Flex braided steel protection, IPX5 splash resistance and machine-washable construction reduce bite leakage, urine shorting and fire risk at the source.',
    '零异物硬梗感': 'No Hard Ridge Feel',
    '圆形截面微线设计，长时间趴卧无感知，如母体羊水般的自然体感，适配幼宠至中大型犬全体型覆盖。': 'Round-section micro-wire design remains imperceptible during long rest, creating a natural warmth suitable for kittens, puppies and medium-to-large dogs.',
    '申请城市合伙人资格': 'Apply for City Partner',
    '查看产品系列': 'View Product Line',
    '安全事故记录': 'Safety Incident Record',
    '防尿湿防泼水': 'Urine & Splash Resistant',
    '合伙人毛利保障': 'Partner Gross Margin',
    '产品系列': 'Product Line',
    '产品系列 · 全线 UL 认证元件': 'Product Line · All Models with UL-listed Heating Elements',
    '每款产品均配备 UL 认证加热元件、Armor-Flex 防抓咬钢丝外壳、IPX5 防水与整垫机洗能力，适配线上 / 线下 / 宠物医院全渠道销售场景。': 'Every model uses UL-listed heating elements, Armor-Flex anti-bite steel protection, IPX5 water resistance and washable construction for online, offline and veterinary channels.',
    '幼宠初阶热垫': 'Starter Mat for Young Pets',
    '猫犬双区智能垫': 'Dual-zone Smart Mat for Cats and Dogs',
    '中大型犬恒温床': 'Constant-warmth Bed for Medium-large Dogs',
    '单区温控': 'Single-zone Heating',
    '双区独立控温': 'Dual-zone Control',
    '三区独立控温': 'Three-zone Control',
    'UL 认证加热元件': 'UL-listed Heating Element',
    'IPX5 防水 · 整垫可洗': 'IPX5 Water-resistant · Washable Mat',
    'Armor-Flex 防抓咬钢丝外壳': 'Armor-Flex Anti-bite Steel Shell',
    '真实市场好评': 'Verified Market Reviews',
    '用户口碑沉淀': 'User Reputation',
    '安全底线指标': 'Safety Baseline',
    '产品召回事件': 'Product Recalls',
    '召回记录': 'Recall Record',
    '渠道利润空间': 'Channel Profit Room',
    'B2B2C 城市合伙人计划': 'B2B2C City Partner Program',
    '申请 VineHeat™ 城市合伙人': 'Apply for VineHeat™ City Partner',
    '共享高端宠物智能温控红利': 'Share the Premium Smart Pet Comfort Opportunity',
    '区域授权经销商': 'Regional Authorized Dealer',
    '严密控价 · 零容忍串货 · 保障 40%+ 毛利': 'Strict Price Control · Zero Cross-region Leakage · 40%+ Margin',
    '严格执行统一零售价与区域保护政策，对跨区串货和低价倾销实行零容忍。霍曼人智能供暖总部持续维护价格秩序，为每位区域合伙人确保稳定可持续的利润空间。': 'Unified retail pricing and regional protection are strictly enforced. Cross-region leakage and low-price dumping receive zero tolerance to protect sustainable partner profit.',
    '零安全事故基底 · 消除消费者责任风险': 'Zero-incident Foundation · Lower Consumer Liability Risk',
    '工业级 PTC-Circ™ 物料彻底消除低温烫伤、抓咬短路与尿湿起火三类核心风险。产品责任险覆盖完整，帮助合伙人从根本上规避消费者投诉、平台强制下架与法律诉讼风险。': 'Industrial-grade PTC-Circ™ materials reduce low-temperature burns, bite short circuits and urine-related fire risks. Product-liability coverage helps partners avoid complaints, takedowns and legal exposure.',
    '总部全域流量赋能 · 全渠道线索导入': 'Headquarters Traffic Support · Omni-channel Lead Flow',
    'WarmManHeating 总部持续投入抖音 / 天猫 / 京东 / 小红书全渠道品牌建设，区域精准流量直接导入城市合伙人，实现公域私域双闭环持续变现。': 'WarmManHeating continues investing across Douyin, Tmall, JD and Xiaohongshu, routing regional traffic to city partners for public-private traffic conversion.',
    '通道 01': 'Track 01',
    '通道 02': 'Track 02',
    '通道 03': 'Track 03',
    '通道 04': 'Track 04',
    '线上电商合伙人': 'Online E-commerce Partner',
    '线下连锁宠物店': 'Offline Pet Store Chain',
    '宠物医院渠道': 'Veterinary Channel',
    '跨境 / 全球电商': 'Cross-border / Global E-commerce',
    '申请 VineHeat™ 城市合伙人计划': 'Apply for VineHeat™ City Partner Program',

    '客户行动中心 · 05   双通道线索捕获': 'Action Center · 05   Dual-track Lead Capture',
    '选择': 'Choose Your',
    '行动轨道': 'Action Track',
    'B2B 企业技术套件申请与 B2C 区域授权经销商通道，分别由无锡霍曼智能环境科技有限公司对应部门直接审核，按 SLA 极速响应。': 'B2B technical kit requests and B2B2C regional dealership applications are reviewed directly by the relevant WarmManHeating teams under clear SLA response rules.',
    '/ 01   B2B 企业技术通道': '/ 01   B2B Enterprise Technical Channel',
    '申请免费': 'Request a Free',
    '独家面向企业 R&D、采购与产品管理决策层。套件由无锡仓库顺丰工业件 48H 送达。': 'Designed for enterprise R&D, procurement and product decision-makers. Kits are dispatched from the Wuxi warehouse within 48H.',
    '1m PTC-Circ™ 实物线材样品（圆形截面）': '1m PTC-Circ™ physical wire sample (round section)',
    'UL / CE / RoHS / TÜV 测试报告全册': 'Full UL / CE / RoHS / TÜV test reports',
    '高温压覆实测视频资料 U 盘': 'USB drive with high-temperature compression-test video',
    '“核心技术支持 VineHeat™” PVD 金属吊牌样本': '“Powered by VineHeat™” PVD metal hangtag sample',
    '您的职衔 / 部门 *': 'Your title / department *',
    '主要应用领域 *': 'Primary application field *',
    '仅面向企业决策者 ·': 'Enterprise decision-makers only ·',
    '无锡仓库顺丰发出': 'SF Express dispatch from Wuxi warehouse',
    '提交申请并获取免费技术套件': 'Submit Request & Get Free Tech Kit',
    '严格准入：': 'Strict access:',
    '本套件仅向持有营业执照的企业研发、采购及产品管理决策人员开放。霍曼人智能供暖团队将人工审核企业邮箱域名后发出。': 'This kit is only available to verified enterprise R&D, procurement and product decision-makers. WarmManHeating manually reviews corporate email domains before dispatch.',
    '/ 02   B2B2C 渠道授权通道': '/ 02   B2B2C Dealership Channel',
    '申请 VineHeat™': 'Apply for VineHeat™',
    '区域授权经销商资格': 'Regional Authorized Dealership',
    '面向线上电商 / 线下连锁宠物店 / 宠物医院 / 跨境电商。渠道总监直接审批，1 个工作日内安排入驻咨询。': 'For online sellers, offline pet-store chains, veterinary channels and cross-border e-commerce. Channel directors review directly within one business day.',
    '负责人姓名 *': 'Contact person *',
    '店铺 / 渠道名称 *': 'Store / channel name *',
    '渠道类型 *': 'Channel type *',
    '首批备货偏好 *': 'First-batch inventory preference *',
    '负责人联系电话 *': 'Contact phone *',
    '渠道销售总监直接审核 ·': 'Reviewed by channel sales director ·',
    '安排入驻咨询': 'for onboarding consultation',
    '提交申请并锁定区域保护': 'Submit Application & Lock Regional Protection',
    '先申请先审核：': 'First applied, first reviewed:',
    'VineHeat 每个城市核心商圈原则上仅设 1 家独家授权合伙人，城市保护资格以申请受理顺序为准。': 'VineHeat generally appoints only one exclusive partner per core commercial zone. Regional protection follows application acceptance order.',

    'VineHeat PTC-Circ™ 大中华区商务与技术中心': 'VineHeat PTC-Circ™ Greater China Commercial & Technical Hub',
    '无锡霍曼智能环境科技有限公司 · 霍曼人智能供暖 · WarmManHeating': 'Wuxi Homan Intelligent Environment Technology Co., Ltd. · WarmManHeating',
    'B2B 企业通道': 'B2B Enterprise Channel',
    '申请 PTC-Circ™ 技术体验盒': 'Request PTC-Circ™ Technical Kit',
    '1m 线材样品 · 测试报告 · 联名吊牌样本': '1m wire sample · Test reports · Co-brand hangtag sample',
    'B2B2C 渠道通道': 'B2B2C Dealership Channel',
    '区域保护 · 控价体系 · 40%+ 毛利保障': 'Regional protection · Price control · 40%+ gross margin',
    '核心页面': 'Core Pages',
    '全球双轨入口': 'Global Dual-track Gateway',
    'B2B 工业供应链中枢': 'B2B Industrial Supply Chain Hub',
    '柔性供暖整体方案': 'Flexible Heating Solution',
    'VineHeat 宠物温控生活馆': 'VineHeat Pet Comfort Studio',
    '客户行动中心': 'Action Center',
    '交付与信任': 'Delivery & Trust',
    '定位：': 'Positioning:',
    '加热线材与原材料供应商': 'Heating wire and raw-material supplier',
    '承诺：': 'Commitment:',
    '不生产消费端电热毯成品': 'No consumer electric blanket manufacturing',
    '履约：': 'Fulfillment:',
    '本地法人 · 本地税票 · 本地物流': 'Local entity · Local invoices · Local logistics',
    '样品发货 / 1 工作日渠道回访': 'sample dispatch / 1 business-day channel follow-up',
    '官方联系方式': 'Official Contact',
    '企业微信快速对接': 'WeCom Quick Contact',
    '与 USA TC Company Global Portal 法律、税务与运营独立': 'Legally, fiscally and operationally independent from USA TC Company Global Portal',
    '独立法人 / 本地税务 / 本地履约 · v 2026.3': 'Independent legal entity / Local tax / Local fulfillment · v 2026.3'
  };

  Object.assign(TEXT, {
    '/ 01 B2B 企业技术通道': '/ 01 B2B Enterprise Technical Channel',
    '/ 02 B2B2C 渠道授权通道': '/ 02 B2B2C Dealership Channel',
    '01 / 03 极致安全守护': '01 / 03 Extreme Safety Protection',
    '01 / 03 精密温控集成 · OEM/ODM': '01 / 03 Precision Heating Integration · OEM/ODM',
    '01 / 04 授权源头与信任背书': '01 / 04 Authorization Source & Trust Proof',
    '02 / 03 产品系列': '02 / 03 Product Line',
    '02 / 03 智能睡眠算法 · 4 阶段': '02 / 03 Smart Sleep Algorithm · 4 Phases',
    '02 / 04 高端纺织品成分集成': '02 / 04 Premium Textile Ingredient Integration',
    '03 / 03 B2B2C 城市合伙人计划': '03 / 03 B2B2C City Partner Program',
    '03 / 03 绿色供应链 · 成分品牌联名': '03 / 03 Green Supply Chain · Ingredient Co-branding',
    '03 / 04 应用矩阵与实时模拟': '03 / 04 Application Matrix & Live Simulation',
    '04 / 04 核心行动': '04 / 04 Primary Action',
    '1 个工作日': '1 Business Day',
    '38°C 激活': '38°C Active',
    '38°C 物理断流': '38°C Physical Current Throttling',
    '40 × 30cm · 单区温控 · 12W': '40 × 30cm · Single-zone Heating · 12W',
    '45cm · 双区独立控温 · 22W': '45cm · Dual-zone Independent Heating · 22W',
    '48H 无锡仓库顺丰发出': '48H SF Express Dispatch from Wuxi Warehouse',
    '48H 样品发货 / 1 工作日渠道回访': '48H sample dispatch / 1 business-day channel follow-up',
    '60 × 40cm · 三区独立控温 · 40W': '60 × 40cm · Three-zone Independent Heating · 40W',
    '65°C 危险阈值': '65°C Danger Threshold',
    '8H 整夜耗电': '8H Overnight Power Use',
    '>99.8% 工业级良率': '>99.8% Industrial-grade Yield',
    'B2B 技术信任指标': 'B2B Technical Trust Metrics',
    'B2B2C 渠道合作指标': 'B2B2C Channel Partnership Metrics',
    'PTC 自控温交互模拟器': 'PTC Self-regulating Interactive Simulator',
    'PTC-Circ™ 实时热力图': 'PTC-Circ™ Live Thermal Map',
    'SLA · 仅面向企业决策者 ·': 'SLA · Enterprise decision-makers only ·',
    'SLA · 渠道销售总监直接审核 ·': 'SLA · Reviewed directly by channel sales director ·',
    'TC Bio-Heating Lab 生理学数据库': 'TC Bio-Heating Lab Physiology Database',
    'VineHeat 宠物安全与渠道指标': 'VineHeat Pet Safety & Channel Metrics',
    'VineHeat™ 智能宠物': 'VineHeat™ Smart Pet Comfort',
    'WARMMANHEATING · 总经理': 'WARMMANHEATING · General Manager',
    'WIPO / USPTO 专利保护': 'WIPO / USPTO Patent Protection',
    'WarmManHeating 霍曼人智能供暖': 'WarmManHeating',
    'WarmManHeating 霍曼人智能供暖 · 大中华区商务与技术中心': 'WarmManHeating · Greater China Commercial & Technical Center',
    '© 2026 无锡霍曼智能环境科技有限公司': '© 2026 Wuxi Homan Intelligent Environment Technology Co., Ltd.',
    '严密控价 · 40%+ 毛利保障': 'Strict Price Control · 40%+ Gross Margin',
    '零安全事故记录 · 消除法律风险': 'Zero Safety Incident Record · Lower Legal Risk',
    '全渠道流量赋能 · 总部精准引流': 'Omni-channel Traffic Support · Headquarters-led Lead Flow',
    '全网统一管控，杜绝串货，确保可持续利润空间。': 'Unified online price governance prevents cross-region leakage and protects sustainable profit.',
    '工业级 PTC 物料构成，产品责任险全覆盖。': 'Industrial-grade PTC materials are backed by full product-liability coverage.',
    '公域私域双闭环，区域精准流量直接导入。': 'Public and private traffic loops route qualified regional leads directly to partners.',
    '— 全网统一管控，杜绝串货，确保可持续利润空间。': '— Unified online price governance prevents cross-region leakage and protects sustainable profit.',
    '— 工业级 PTC 物料构成，产品责任险全覆盖。': '— Industrial-grade PTC materials are backed by full product-liability coverage.',
    '— 公域私域双闭环，区域精准流量直接导入。': '— Public and private traffic loops route qualified regional leads directly to partners.',
    '— 不依赖笨重控制器，降低低温烫伤与起火隐患。PTC 晶体结构在体感超温时自动收缩电阻，从分子层级锁定安全温区。': '— No bulky controller required, reducing low-temperature burn and fire risks. The PTC crystal structure increases resistance when overheated and locks safety at the molecular level.',
    '— Armor-Flex 军工级钢丝编织外壳，IPX5 全面防泼水，整垫机洗，从根源杜绝抓咬漏电与尿湿起火三类核心风险。': '— Armor-Flex braided steel protection, IPX5 splash resistance and machine-washable construction reduce bite leakage, urine shorting and fire risk at the source.',
    '— 圆形截面微线设计，长时间趴卧无感知，如母体羊水般的自然体感，适配幼宠至中大型犬全体型覆盖。': '— Round-section micro-wire design remains imperceptible during long rest, creating natural warmth suitable for young pets through medium-to-large dogs.',
    '— 无锡霍曼智能环境科技有限公司（WarmManHeating，霍曼人智能供暖）为中国本地合规主体，与 USA TC Company Global Portal': '— Wuxi Homan Intelligent Environment Technology Co., Ltd. (WarmManHeating) is a compliant local Chinese entity and is independent from USA TC Company Global Portal',
    '。 本地法人 · 本地税票 · 本地履约。 苏 ICP 备 2026XXXXXX 号': '. Local legal entity · Local invoices · Local fulfillment. Su ICP Filing No. 2026XXXXXX',
    '⚠ 重要声明：霍曼人智能供暖严格定位为加热元件与线材原材料供应商，': 'Important Notice: WarmManHeating is strictly positioned as a heating-element and wire-material supplier,',
    '霍曼人智能供暖严格定位为': 'WarmManHeating is strictly positioned as',
    '， 不直接生产面向消费者的电热毯成品，与床品品牌合作伙伴形成清晰产业分工，': ', and does not directly manufacture consumer electric blanket finished products. It maintains a clear industrial role with bedding brand partners,',
    '，与床品品牌合作伙伴之间无渠道竞争关系。': ', with no channel competition against bedding brand partners.',
    '大中华区独家总代理 · 制造交付伙伴 · 商务中枢': 'Greater China Sole Master Agent · Manufacturing Delivery Partner · Commercial Hub',
    '大中华区独家授权': 'Greater China Exclusive Authorization',
    '无锡霍曼智能环境科技有限公司 / WarmManHeating': 'Wuxi Homan Intelligent Environment Technology Co., Ltd. / WarmManHeating',
    '无锡霍曼智能环境科技有限公司（霍曼人智能供暖，WarmManHeating）持有美国 TC Company 颁发的': 'Wuxi Homan Intelligent Environment Technology Co., Ltd. (WarmManHeating) holds the',
    '本授权确认': 'This authorization confirms',
    '，全权承接 VineHeat PTC-Circ™ 在中国大陆、港澳台地区的技术授权、本地化制造交付与商务对接。所有合作通过中国合规法人结算，享受': ', fully undertaking VineHeat PTC-Circ™ technical authorization, localized manufacturing delivery and commercial coordination across Mainland China, Hong Kong, Macau and Taiwan. All cooperation is settled through a compliant Chinese legal entity with',
    '增值税专用发票': 'special VAT invoices',
    '工厂审计开放预约': 'factory audits available by appointment',
    '全链路确定性。': 'end-to-end certainty.',
    '进入 B2B 工业供应链中枢': 'Enter the B2B Industrial Supply Chain Hub',
    '进入 VineHeat 智能宠物温控生活馆': 'Enter the VineHeat Smart Pet Comfort Studio',
    '传统方案': 'Legacy System',
    '依托': 'Powered by',
    '为高端床垫与家纺品牌提供核心热管理成分集成。依托': 'Providing core thermal-management ingredient integration for premium mattress and home textile brands. Powered by',
    '，精准集成实现纺织品表面温度锁定在': ', precision integration locks textile surface temperature at',
    '皮肤入睡黄金温区。适用于高端床品 OEM / ODM 采购集成。': 'the ideal skin-comfort sleep temperature zone, suitable for premium bedding OEM / ODM procurement integration.',
    '双层棉被压覆实测：传统线飙升突破': 'Covered-duvet compression test: conventional wire surges past',
    '；PTC-Circ™ 由晶体结构在': '; PTC-Circ™ uses its crystal structure to throttle current at',
    '＞65°C · 起火风险': '>65°C · Fire Risk',
    '医疗级定位背书，适配候诊区与术后康复温控需求。': 'Medical-positioning support for waiting areas and post-operative recovery temperature management.',
    '天猫 / 京东 / 抖音运营，享区域流量保护与品牌授权展示权。': 'For Tmall, JD and Douyin operations, with regional traffic protection and authorized brand display rights.',
    '实体体验场景赋能，品牌专区陈列设计与导购培训支持。': 'Offline experience enablement with branded display-zone design and sales-associate training.',
    '海外华人市场与东南亚高端宠物渠道，优先资源配置支持。': 'Priority resource support for overseas Chinese markets and premium pet channels in Southeast Asia.',
    '面向研发、采购与产品管理决策层。套件包含：1m 实物线材样品 · UL/CE/RoHS/TÜV 测试报告全册 · 高温压覆测试视频 USB · "Powered by VineHeat™" PVD 金属吊牌样本 · 专属 OEM 排线方案草图（48H 交付）。': 'Designed for R&D, procurement and product-management decision-makers. The kit includes a 1m physical wire sample, full UL/CE/RoHS/TÜV reports, high-temperature compression-test video USB, a "Powered by VineHeat™" PVD metal hangtag sample and a dedicated OEM wire-layout sketch delivered within 48H.',
    '无锡现货仓常备，零清关风险，紧急订单 6 小时极速响应，顺丰工业件全国直达。': 'Wuxi stock warehouse availability, no customs-clearance risk, 6-hour rapid response for urgent orders and nationwide SF industrial delivery.',
    '首席技术官 / CTO': 'Chief Technology Officer / CTO',
    '研发总监': 'R&D Director',
    '采购经理': 'Procurement Manager',
    '产品设计师': 'Product Designer',
    '企业高管 / 总经理': 'Executive / General Manager',
    '家用纺织 / 高端床品': 'Home Textiles / Premium Bedding',
    '智能穿戴 / 功能服装': 'Smart Wearables / Functional Apparel',
    '医疗康复 / 热疗': 'Medical Recovery / Heat Therapy',
    '宠物智能产品': 'Smart Pet Products',
    '其他应用领域': 'Other Application Fields',
    '纯线上电商': 'Online-only E-commerce',
    '线下连锁宠物店': 'Offline Pet Store Chain',
    '少量试销 · < 50 件': 'Small Trial · < 50 Units',
    '标准启动 · 50 – 200 件': 'Standard Launch · 50–200 Units',
    '规模拓展 · 200 – 1,000 件': 'Scale Expansion · 200–1,000 Units',
    '城市合伙人 · > 1,000 件': 'City Partner · > 1,000 Units',
    '请填写您的姓名': 'Please enter your name',
    '请填写企业工作邮箱（QQ / 163 / Gmail 等公共邮箱不受理）': 'Please enter a corporate work email. Public email domains such as QQ, 163 or Gmail are not accepted.',
    '请填写公司全称': 'Please enter the full registered company name',
    '请选择您的职衔': 'Please select your title',
    '请选择主要应用领域': 'Please select the primary application field',
    '请填写负责人姓名': 'Please enter the contact person name',
    '请填写店铺名称': 'Please enter the store or channel name',
    '请选择渠道类型': 'Please select the channel type',
    '请选择首批备货偏好': 'Please select the first-batch inventory preference',
    '请填写有效联系电话': 'Please enter a valid contact phone number',
    '客户行动中心 · 05 双通道线索捕获': 'Action Center · 05 Dual-track Lead Capture',
    '主导航': 'Primary Navigation',
    '语言切换': 'Language Switcher',
    '江苏省无锡市新吴区菱湖大道 XXX 号': 'No. XXX, Linghu Avenue, Xinwu District, Wuxi, Jiangsu, China',
    '苏 ICP 备 2026XXXXXX 号-1': 'Su ICP Filing No. 2026XXXXXX-1',
    '苏公网安备 32021102XXXXXX 号': 'Su Public Security Filing No. 32021102XXXXXX',
    '异常折叠区': 'Abnormal Fold Zone',
    '厚被覆盖区': 'Heavy-cover Zone',
    '物理自限': 'Physical Self-limiting',
    '物理自限温启动': 'Physical Self-limiting Activated',
    '常态运行': 'Normal Operation',
    '⚡ 异常折叠': 'Abnormal Fold',
    '⚡ 厚被覆盖': 'Heavy Cover'
  });

  const PLACEHOLDERS = {
    '您的姓名 *': 'Your name *',
    '企业官方邮箱 *': 'Corporate email *',
    '注册公司全称 *': 'Registered company name *',
    '负责人姓名 *': 'Contact person *',
    '店铺 / 渠道名称 *': 'Store / channel name *',
    '负责人联系电话 *': 'Contact phone *'
  };

  const TITLES = {
    '无锡霍曼智能环境科技有限公司 | WarmManHeating 霍曼人智能供暖': 'Wuxi Homan Intelligent Environment Technology Co., Ltd. | WarmManHeating',
    'B2B 工业供应链中枢 | WarmManHeating × VineHeat PTC-Circ™': 'B2B Industrial Supply Chain Hub | WarmManHeating × VineHeat PTC-Circ™',
    '柔性供暖整体方案 · OEM/ODM 床品成分集成 | WarmManHeating × VineHeat™': 'Flexible Heating Solution · OEM/ODM Bedding Ingredient Integration | WarmManHeating × VineHeat™',
    'VineHeat™ 智能宠物温控生活馆 | 物理自限温宠物热垫': 'VineHeat™ Smart Pet Comfort Studio | Physical Self-limiting Heated Pet Mats',
    '客户行动中心 | WarmManHeating × VineHeat™': 'Action Center | WarmManHeating × VineHeat™'
  };

  const META = {
    '无锡霍曼智能环境科技有限公司，霍曼人智能供暖，WarmManHeating。提供 B2B 工业供应链中枢与 VineHeat 智能宠物温控生活馆双轨入口。': 'WarmManHeating by Wuxi Homan Intelligent Environment Technology Co., Ltd. provides a dual-track gateway for B2B industrial supply and VineHeat smart pet comfort solutions.',
    'B2B 工业供应链中枢与 B2B2C 智能宠物温控生活馆双轨入口。': 'Dual-track gateway for B2B industrial supply and B2B2C smart pet comfort solutions.',
    '无锡霍曼智能环境科技有限公司（WarmManHeating，霍曼人智能供暖）提供 VineHeat PTC-Circ™ 大中华区技术与商务对接，面向高端床品、智能穿戴与汽车内饰供应链。': 'WarmManHeating provides VineHeat PTC-Circ™ technical and commercial support for Greater China across premium bedding, smart apparel and automotive interior supply chains.',
    'VineHeat PTC-Circ™ ±0.3°C 精准恒温 / 4 阶段智能睡眠温度算法 / 节能 40% / 联名成分品牌赋能。适用于高端床品与家纺 OEM/ODM 采购集成。': 'VineHeat PTC-Circ™ offers ±0.3°C precision warmth, a 4-phase smart sleep algorithm, 40% energy savings and ingredient co-branding for premium bedding OEM/ODM integration.',
    'VineHeat PTC-Circ™ 宠物温控热垫，采用 UL 认证元件、IPX5 防水与 Armor-Flex 防抓咬结构，面向城市合伙人提供 40%+ 毛利保障。': 'VineHeat PTC-Circ™ pet heating mats use UL-listed elements, IPX5 water resistance and Armor-Flex anti-bite construction, with 40%+ partner gross margin protection.',
    '申请 PTC-Circ™ Discovery Kit 技术体验盒，或提交 VineHeat™ 区域授权经销商申请。无锡本地团队按 SLA 快速响应。': 'Request a PTC-Circ™ Discovery Kit or apply for VineHeat™ regional authorized dealership. The Wuxi local team responds under defined SLA rules.'
  };

  function normalizeKey(value) {
    return (value || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const NORMALIZED_TEXT = Object.entries(TEXT).reduce((acc, [key, value]) => {
    acc[normalizeKey(key)] = value;
    return acc;
  }, {});
  const NORMALIZED_PLACEHOLDERS = Object.entries(PLACEHOLDERS).reduce((acc, [key, value]) => {
    acc[normalizeKey(key)] = value;
    return acc;
  }, {});
  const NORMALIZED_TITLES = Object.entries(TITLES).reduce((acc, [key, value]) => {
    acc[normalizeKey(key)] = value;
    return acc;
  }, {});
  const NORMALIZED_META = Object.entries(META).reduce((acc, [key, value]) => {
    acc[normalizeKey(key)] = value;
    return acc;
  }, {});

  function translateValue(original, lang) {
    if (lang !== 'en') return original;
    return TEXT[original] || NORMALIZED_TEXT[normalizeKey(original)] || original;
  }

  function preserveWrap(value, translated) {
    const leading = value.match(/^\\s*/)?.[0] || '';
    const trailing = value.match(/\\s*$/)?.[0] || '';
    return leading + translated + trailing;
  }

  function applyText(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!node._wmOriginal) node._wmOriginal = node.nodeValue;
      const key = node._wmOriginal.trim();
      const translated = translateValue(key, lang);
      node.nodeValue = preserveWrap(node._wmOriginal, translated);
    });
  }

  function applyAttributes(lang) {
    document.querySelectorAll('[placeholder]').forEach(el => {
      if (!el.dataset.wmPlaceholder) el.dataset.wmPlaceholder = el.getAttribute('placeholder');
      const original = el.dataset.wmPlaceholder;
      el.setAttribute('placeholder', lang === 'en' ? (PLACEHOLDERS[original] || NORMALIZED_PLACEHOLDERS[normalizeKey(original)] || original) : original);
    });
    document.querySelectorAll('[title], [alt], [aria-label]').forEach(el => {
      ['title', 'alt', 'aria-label'].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        const dataKey = `wm${attr.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase())}`;
        if (!el.dataset[dataKey]) el.dataset[dataKey] = el.getAttribute(attr);
        const original = el.dataset[dataKey];
        el.setAttribute(attr, lang === 'en' ? translateValue(original, lang) : original);
      });
    });
    document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach(el => {
      if (!el.dataset.wmContent) el.dataset.wmContent = el.getAttribute('content') || '';
      const original = el.dataset.wmContent;
      el.setAttribute('content', lang === 'en' ? (META[original] || NORMALIZED_META[normalizeKey(original)] || original) : original);
    });
    if (!document.documentElement.dataset.wmTitle) document.documentElement.dataset.wmTitle = document.title;
    const originalTitle = document.documentElement.dataset.wmTitle;
    document.title = lang === 'en' ? (TITLES[originalTitle] || NORMALIZED_TITLES[normalizeKey(originalTitle)] || originalTitle) : originalTitle;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  }

  function updateButtons(lang) {
    document.querySelectorAll('.nav__lang button').forEach(btn => {
      btn.classList.toggle('is-on', btn.dataset.lang === lang);
    });
  }

  window.setSiteLanguage = function (lang) {
    const next = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem('wm_lang', next);
    applyText(next);
    applyAttributes(next);
    updateButtons(next);
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.setSiteLanguage(localStorage.getItem('wm_lang') || 'zh');
  });
})();
