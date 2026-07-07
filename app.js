document.addEventListener('DOMContentLoaded', () => {
    cleanupLocalStorageWarnings();
    initTheme();
    initLanguage();
    initPasswordGate();
    initNavigation();
    initSimulator();
    initCrossBorder();
    initChecklist();
    initEditableText();
});

function cleanupLocalStorageWarnings() {
    try {
        const keysToRemove = [];
        const oldValuesToPurge = [
            "Low (No legal asset)",
            "High (Own client list)",
            "None (Belongs to employer)",
            "Client Control Value",
            "较低 (无法律权益资产)",
            "极高 (完全拥有商业客户名册)",
            "无 (客户资产全归国内供应商所有)",
            "客户资源拥有权",
            "国内母公司保障底薪 (加元)",
            "母公司按您拉来的总订单金额给您个人计发的提成比例。",
            "Clear goods & deliver to customer",
            "Pay broker fee, import GST, and transport the caps/wrappers to the buyer's warehouse.",
            "Issue sales invoice & collect balance",
            "Bill the customer, collect the remaining funds, and measure net cash margin.",
            "Clear goods &amp; deliver to customer",
            "Issue sales invoice &amp; collect balance"
        ];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('editable-text-')) {
                const val = localStorage.getItem(key);
                if (val && (
                    val.includes('MYMEMORY WARNING') || 
                    val.includes('data-i18n=') ||
                    key.includes('cb-guide') ||
                    oldValuesToPurge.includes(val.trim()) ||
                    val.includes('highest tax margin rate') ||
                    val.includes('taxable income is about $80K') ||
                    val.includes('end of day tax rate')
                )) {
                    keysToRemove.push(key);
                }
            }
        }
        keysToRemove.forEach(key => localStorage.removeItem(key));
    } catch (e) {
        console.error('Error cleaning up local storage:', e);
    }
}

/* =========================================================================
   0. INTERNATIONALIZATION (i18n) DICTIONARY
   ========================================================================= */
const dictionary = {
    "en": {
        "lock-title": "System Locked",
        "lock-subtitle": "Enter password to access the decision advisory system",
        "lock-remember": "Remember password (30 days)",
        "lock-btn": "Unlock System",
        "lock-error-wrong": "Incorrect password. Please try again.",
        "app-title": "Business Structure Decision Advisor",
        "nav-roadmap": "1. Phased Roadmap",
        "nav-simulator": "2. Financial Simulator",
        "nav-crossborder": "3. Cross-Border Tax",
        "nav-checklist": "4. Trial Order Checklist",
        "nav-cpa-guide": "5. CPA Strategic Guide",
        "btn-export": "💾 Export Customized HTML",
        "sidebar-cpa-baseline": "Current Income: $100K CAD CPA",
        "header-title": "Business Structure Decision Advisor",
        "header-subtitle": "Transitioning from CPA Accountant to Solopreneur (Aluminum Niche Sales)",
        "user-name": "Professional CPA",
        "user-role": "Ontario, Canada",
        "roadmap-card-title": "The \"Immediate Start\" Phased Strategy",
        "roadmap-card-desc": "The most critical task is to validate customer demand. Setting up corporations, foreign trade accounts, and custom contracts can create friction. Below is your recommended operational sequence:",
        "roadmap-step1-title": "Phase 1: Sole Proprietorship / Agent",
        "roadmap-step1-oh": "Overhead:",
        "roadmap-step1-time": "Time:",
        "roadmap-step1-li1": "Use your personal legal name for the first 1-2 trial orders.",
        "roadmap-step1-li2": "Or work as a commission-based sales representative (Agent) for the home company.",
        "roadmap-step1-li3": "Eliminates administrative friction (no corporate bank account, no tax filing overhead).",
        "roadmap-step1-badge": "Go-To-Market Ready",
        "roadmap-step2-title": "Validation Gate (First Orders Completed)",
        "roadmap-step2-desc": "Collect customer feedback, confirm product margins, establish delivery times from China, and verify quality control.",
        "roadmap-step3-title": "Phase 2: Incorporate (Canada Corp)",
        "roadmap-step3-oh": "Overhead:",
        "roadmap-step3-time": "Time:",
        "roadmap-step3-li1": "Register a Canadian corporation (e.g. Ontario or Federal).",
        "roadmap-step3-li2": "Isolate personal liability from trade transactions.",
        "roadmap-step3-li3": "Gain full ownership and control over customer lists.",
        "roadmap-step3-li4": "Set up corporate transfer pricing to optimize taxes with China.",
        "roadmap-step3-badge": "Scale & Tax Shield",
        "roadmap-comp-title": "Comparison Summary",
        "roadmap-th-criteria": "Criteria",
        "roadmap-th-p1": "Phase 1: Agent / Sole Prop",
        "roadmap-th-p2": "Phase 2: Corp (Distributor)",
        "roadmap-td-setup": "Setup Complexity",
        "roadmap-td-setup-p1": "None (Instant)",
        "roadmap-td-setup-p2": "Medium (1-2 weeks, bank account, business registration)",
        "roadmap-td-ctrl": "Control of Customers",
        "roadmap-td-ctrl-p1": "Low (Customers often belong to home company)",
        "roadmap-td-ctrl-p2": "High (You hold contracts, cross-sell rights, and list)",
        "roadmap-td-shield": "CRA Audit/Tax Shield",
        "roadmap-td-shield-p1": "Weak (Profits add directly to personal tax bracket)",
        "roadmap-td-shield-p2": "Strong (Tax deferral, small business rate ~12.2%)",
        "roadmap-td-liab": "Liability Exposure",
        "roadmap-td-liab-p1": "High (Personal assets exposed to trade disputes)",
        "roadmap-td-liab-p2": "Low (Limited to corporate assets)",
        "roadmap-td-cb": "Cross-Border Flex",
        "roadmap-td-cb-p1": "Limited (Standard personal bank accounts)",
        "roadmap-td-cb-p2": "High (Corporate transfer pricing, FX accounts)",
        "roadmap-why-title": "Why This Matters For You",
        "roadmap-why-item1-title": "Your CPA Salary is $100K",
        "roadmap-why-item1-desc": "As a Canadian resident earning $100K, your marginal tax rate is already ~43%. Any additional income earned personally will be taxed at nearly half. A corporation acts as a critical tax shield, allowing you to keep profits in the business at a tax rate of just 12.2%.",
        "roadmap-btn-next": "Analyze Financial Simulator →",
        "sim-card-title": "Financial Assumptions",
        "sim-sec-baseline": "Current Baseline",
        "sim-cpa-salary": "CPA Current Gross Salary (CAD)",
        "sim-sec-projections": "New Business Sales Projections",
        "sim-gross-sales": "Annual Gross Sales (CAD)",
        "sim-profit-margin": "Gross Profit Margin % (Canada Corp)",
        "sim-profit-margin-help": "For aluminum products (selling price minus import COGS)",
        "sim-expenses": "Operating Expense Rate %",
        "sim-expenses-help": "Covers travel, samples, website, software, accounting. (Calculated as % of sales + $1,000 CAD fixed overhead)",
        "sim-sec-opt2": "Option 2 (Employee / Sales Rep Agent)",
        "sim-agent-base": "Base Salary from Home Company (CAD)",
        "sim-agent-comm": "Commission Rate %",
        "sim-agent-comm-help": "Percentage of gross sales generated paid to you personally.",
        "card-cpa-label": "Current CPA Career",
        "card-cpa-desc": "Net Take-Home (Employment Taxed)",
        "card-corp-label": "Phase 2: Canada Corp Distributor",
        "card-emp-label": "Option 2: Sales Rep (Employee)",
        "card-emp-desc": "Base + Commission (T4 taxed)",
        "chart-title": "Net Take-Home Income vs. Annual Gross Sales",
        "legend-cpa": "Current CPA Baseline",
        "legend-corp": "Canada Corp (Distributor)",
        "legend-emp": "Employee / Sales Rep",
        "table-title": "Financial Breakdown",
        "table-th-item": "Line Item",
        "table-th-p1": "Phase 1: Agent / Sole Prop",
        "table-th-p2": "Phase 2: Canada Corp",
        "table-th-emp": "Option 2: Sales Rep (Employee)",
        "table-td-revenue": "Gross Business Revenues",
        "table-td-cogs": "Business Costs / COGS",
        "table-td-cogs-zero": "$0 (Covered by company)",
        "table-td-expenses": "Operating Expenses",
        "table-td-exp-zero": "$0 (Covered by company)",
        "table-td-corpnet": "Net Corporate Profit",
        "table-divider-tax": "Taxation Layer",
        "table-td-corptax": "Corporate Income Tax (SBD)",
        "table-td-perstaxable": "Personal Taxable Income",
        "table-td-taxpaid": "Personal Income Tax Paid",
        "table-td-nettotal": "Total Net Take-Home",
        "table-td-control": "Relation to customers",
        "table-td-control-low": "Direct",
        "table-td-control-high": "Direct",
        "table-td-control-none": "Indirect",
        "cb-card-title": "China-Canada Transfer Pricing & VAT Rebate Optimizer",
        "cb-sec-title": "Trade & Tax Rates",
        "cb-china-cost": "China Production Cost (FOB China - CAD)",
        "cb-china-cost-help": "Direct manufacturing and packaging cost inside China per unit.",
        "cb-invoice-price": "Invoiced Price to Canada (Transfer Price - CAD)",
        "cb-invoice-price-help": "The price the Chinese factory bills your Canadian entity. Adjusting this shifts profit between Canada and China.",
        "cb-china-vat": "China VAT Export Rebate Rate %",
        "cb-china-vat-help": "Chinese government rebate on exported aluminum goods. Maximizing this returns cash in China.",
        "cb-canada-sell": "Final Selling Price in Canada (CAD)",
        "cb-canada-sell-help": "Price paid by your Canadian customer per unit.",
        "cb-vis-title": "Unit Profit Split & Global Tax",
        "cb-node-cn": "🇨🇳 Factory (China)",
        "cb-node-cn-sub": "Profit + 13% VAT rebate",
        "cb-arrow-tp": "Transfer Price:",
        "cb-node-ca": "🇨🇦 Distributor (Canada)",
        "cb-node-ca-sub": "Before local taxes & expenses",
        "cb-sum-title": "Global Optimization Summary (Per Unit)",
        "cb-sum-rev": "Total Unit Revenue:",
        "cb-sum-cn": "Chinese Profit Margin (incl. Rebate):",
        "cb-sum-ca": "Canadian Margin (Before local expenses):",
        "cb-sum-tax": "Combined Tax Paid (China & Canada):",
        "cb-btn-show-details": "📋 Show Calculation Formulas",
        "cb-btn-hide-details": "📋 Hide Calculation Formulas",
        "cb-det-cn-title": "🇨🇳 China Factory Formula",
        "cb-det-cn-pretax": "1. Pre-tax Profit:",
        "cb-det-cn-tax": "2. Income Tax (25%):",
        "cb-det-cn-rebate": "3. VAT Rebate (13%):",
        "cb-det-cn-net": "Net China Profit:",
        "cb-det-ca-title": "🇨🇦 Canada Corp Formula",
        "cb-det-ca-pretax": "1. Pre-tax Margin:",
        "cb-det-ca-tax": "2. Corporate Tax (12.2%):",
        "cb-det-ca-net": "Net Canada Profit:",
        "cb-guide-title": "Transfer Pricing Strategy Guide",
        "cb-guide-a-title": "Scenario A: Shifting Profit to China",
        "cb-guide-a-how": "How: Invoice the Canadian corporation at a higher transfer price (e.g. $70 instead of $45).",
        "cb-guide-a-desc": "Advantage: Maximizes the base value for the **Chinese VAT Export Rebate** and utilizes potentially lower effective tax rates if the Chinese entity qualifies for specialized local export incentives. Highly beneficial if you need to keep capital in RMB to pay suppliers or fund factory operations directly.",
        "cb-guide-b-title": "Scenario B: Shifting Profit to Canada",
        "cb-guide-b-how": "How: Invoice the Canadian corporation at a lower transfer price closer to production cost (e.g. $35).",
        "cb-guide-b-desc": "Advantage: Places the majority of the profit in your Canadian Corporation, where active business income is taxed at only **12.2%** under the Small Business Deduction. Ideal if you want to accumulate CAD, reinvest in Canadian operations, or pay dividends/salary to yourself in Canada.",
        "chk-card-title": "Your Trial Order Blueprint",
        "chk-card-desc": "Step-by-step checklist to execute a single small order as an Agent/Sole Proprietor before setting up a Corporation.",
        "chk-step1": "Step 1: Verify Export & HS Codes (China Side)",
        "chk-step2": "Step 2: Canadian Import Setup (Sole Proprietor)",
        "chk-step3": "Step 3: Secure Customer Order & Deposit",
        "chk-step4": "Step 4: Logistics, Delivery & Invoicing",
        "chk-btn-reset": "Reset Checklist Progress",
        "guide-card-title": "CPA-Focused Compliance & Structural Guide",
        "guide-card-desc": "As a CPA, you already know the mechanics of accounting, which removes 90% of the friction solopreneurs face when incorporating. Here are the specific advanced tax rules and administrative elements you must watch out for:",
        "guide-psb-title": "Personal Services Business (PSB) Risk",
        "guide-psb-desc1": "If you incorporate but act exclusively as a sales representative for one home company, and you would otherwise be considered an employee, the CRA may classify your corporation as a <strong>Personal Services Business (PSB)</strong>.",
        "guide-psb-li1": "Consequence: You lose the Small Business Deduction (SBD). Your corporate tax rate spikes to ~44.5% (Ontario), and you cannot deduct standard business expenses (travel, home office, etc.) other than your own salary.",
        "guide-psb-li2": "Mitigation Strategy: Ensure you operate as a Distributor (buying the aluminum caps/wrappers on your corporate account and selling them to the end client at a markup, holding stock/inventory risk) rather than a direct commission-only agent. Seek multiple clients over time to strengthen independent contractor status.",
        "guide-gst-title": "GST/HST Voluntary Registration",
        "guide-gst-desc1": "Canadian small traders do not have to register for GST/HST until global taxable revenues exceed $30,000 CAD in 4 consecutive calendar quarters.",
        "guide-gst-li1": "Voluntary Registration: In your case, it is highly recommended to register immediately even for a trial order.",
        "guide-gst-li2": "Why? Since you are importing goods from China, you will pay 5% GST at the border (Customs). If you are registered, you can claim 100% of this back as an Input Tax Credit (ITC), keeping cash flow clean. If unregistered, this GST becomes a sunk cost.",
        "guide-admin-title": "Administrative Checklists for Import/Export",
        "guide-admin-c1-title": "1. Business Number (BN)",
        "guide-admin-c1-desc": "Obtained from the CRA (takes 10 mins). You will need this to register import accounts and GST/HST accounts.",
        "guide-admin-c2-title": "2. Import/Export Account (RM)",
        "guide-admin-c2-desc": "Add an import/export program account identifier (RM0001) to your Business Number. A customs broker requires this to clear your goods at the Canadian border.",
        "guide-admin-c3-title": "3. Customs Broker",
        "guide-admin-c3-desc": "Appoint a broker (e.g. FedEx, UPS, or independent brokers like Clearit) to clear shipments. They manage the CBSA customs entry, duties, and GST payments."
    },
    "zh": {
        "lock-title": "系统已锁定",
        "lock-subtitle": "请输入密码以访问决策建议系统",
        "lock-remember": "记住密码 (30天内免登录)",
        "lock-btn": "解锁系统",
        "lock-error-wrong": "密码错误，请重新输入。",
        "app-title": "业务结构决策建议系统",
        "nav-roadmap": "1. 阶段性路线图",
        "nav-simulator": "2. 财务模拟器",
        "nav-crossborder": "3. 跨境税收",
        "nav-checklist": "4. 试单清单",
        "nav-cpa-guide": "5. CPA 专业合规指南",
        "btn-export": "💾 导出自定义 HTML 文件",
        "sidebar-cpa-baseline": "当前年薪: 10万加元 CPA薪资",
        "header-title": "业务结构决策与分析系统",
        "header-subtitle": "从CPA会计师转型为独立创业者 (铝制品细分销售)",
        "user-name": "专业CPA会计师",
        "user-role": "加拿大 安大略省",
        "roadmap-card-title": "“立即启动”阶段性验证策略",
        "roadmap-card-desc": "最关键的任务是验证客户需求。前期立即设立公司、外贸账户和定制合同会带来高昂的行政成本与拖延。以下是推荐的极简操作顺序：",
        "roadmap-step1-title": "阶段 1：个人独资企业 / 佣金代理人",
        "roadmap-step1-oh": "行政成本：",
        "roadmap-step1-time": "耗费时间：",
        "roadmap-step1-li1": "在前1-2笔测试性试单中直接使用您的个人法定名称。",
        "roadmap-step1-li2": "或者作为国内公司的佣金制销售代表（Agent代理人）开展业务，跑通流程。",
        "roadmap-step1-li3": "消除行政摩擦（无需开设公司银行账户，无需公司税务年度申报）。",
        "roadmap-step1-badge": "可立即进入市场",
        "roadmap-step2-title": "验证里程碑 (首批试单完成并收回货款)",
        "roadmap-step2-desc": "收集最终客户反馈，确认产品真实毛利空间，跑通国内货厂发货时效，并验证质量控制流程。",
        "roadmap-step3-title": "阶段 2：成立公司进行规模化运营 (Canada Corp)",
        "roadmap-step3-oh": "维护成本：",
        "roadmap-step3-time": "耗费时间：",
        "roadmap-step3-li1": "正式注册加拿大联邦或省属有限公司（例如安大略省有限公司）。",
        "roadmap-step3-li2": "将个人财产与国际贸易风险有效隔离，规避连带责任。",
        "roadmap-step3-li3": "完全掌握客户关系与谈判权，建立可出售的客户名录资产。",
        "roadmap-step3-li4": "合理规划公司间转移定价，优化中加双边整体税负。",
        "roadmap-step3-badge": "规模扩张与核心税盾",
        "roadmap-comp-title": "不同组织形式对比摘要",
        "roadmap-th-criteria": "对比维度",
        "roadmap-th-p1": "阶段 1: 佣金代表/独资",
        "roadmap-th-p2": "阶段 2: 成立公司 (分销商)",
        "roadmap-td-setup": "设立复杂程度",
        "roadmap-td-setup-p1": "极低 (立即开展)",
        "roadmap-td-setup-p2": "中等 (约1-2周，需开通公司账户、税务登记)",
        "roadmap-td-ctrl": "客户关系掌控力",
        "roadmap-td-ctrl-p1": "较低 (客户实际属于国内供应商)",
        "roadmap-td-ctrl-p2": "极高 (您持有合同、分销权与长期客户名册)",
        "roadmap-td-shield": "税盾与CRA合规",
        "roadmap-td-shield-p1": "较弱 (利润100%并入您的个人所得税表计税)",
        "roadmap-td-shield-p2": "极强 (利润留存享受小企业优惠税率约12.2%)",
        "roadmap-td-liab": "法律诉讼风险",
        "roadmap-td-liab-p1": "较高 (个人资产对贸易纠纷承担无限责任)",
        "roadmap-td-liab-p2": "极低 (仅以公司出资额为限承担有限责任)",
        "roadmap-td-cb": "跨境结算灵活性",
        "roadmap-td-cb-p1": "受限 (个人外汇收支及发票管理较严格)",
        "roadmap-td-cb-p2": "极高 (可灵活利用转移定价、公司间往来款)",
        "roadmap-why-title": "为什么这与您密切相关",
        "roadmap-why-item1-title": "您的当前CPA年薪为10万加元",
        "roadmap-why-item1-desc": "作为年薪10万加元的加拿大居民，您的边际税率已高达约43%。任何以个人名义赚取的额外收入都将被征税近一半。有限公司可以作为关键的税盾，允许您将利润留在公司内，享受仅12.2%的优惠税率。",
        "roadmap-btn-next": "进行财务模拟器测算 →",
        "sim-card-title": "财务模型假设",
        "sim-sec-baseline": "当前基准线",
        "sim-cpa-salary": "CPA当前薪资总额 (加元)",
        "sim-sec-projections": "新公司销售收入预测",
        "sim-gross-sales": "年度总销售额 (加元)",
        "sim-profit-margin": "加国公司毛利率 % (售价-销货成本)",
        "sim-profit-margin-help": "适用于铝制品（加拿大最终销售售价减去中国进口成本）",
        "sim-expenses": "运营费用比率 %",
        "sim-expenses-help": "包含差旅、样品、网页及合规会计支出。(按销售额比例 + 1,000加元固定年折算)",
        "sim-sec-opt2": "方案 2 (成为国内公司直属销售代表/员工)",
        "sim-agent-base": "国内公司保障底薪 (加元)",
        "sim-agent-comm": "提成比例 %",
        "sim-agent-comm-help": "国内公司按您拉来的总订单金额给您个人计发的提成比例。",
        "card-cpa-label": "继续CPA会计职业",
        "card-cpa-desc": "工资扣除个税后净到手薪资",
        "card-corp-label": "阶段 2：加拿大公司分销商",
        "card-emp-label": "方案 2：销售雇员/提成代理",
        "card-emp-desc": "底薪+提成 (扣除T4个人税后到手)",
        "chart-title": "个人净收益 vs. 年度总销售额变化曲线",
        "legend-cpa": "继续CPA本职工作",
        "legend-corp": "成立加拿大公司运作 (分销商)",
        "legend-emp": "做销售代理 (底薪+佣金模式)",
        "table-title": "财务收支明细对比",
        "table-th-item": "对比项目",
        "table-th-p1": "阶段 1: 佣金代理/独资",
        "table-th-p2": "阶段 2: 成立加拿大公司",
        "table-th-emp": "方案 2: 直属销售人员 (T4)",
        "table-td-revenue": "总营业收入 / 订单总额",
        "table-td-cogs": "销货成本 (COGS)",
        "table-td-cogs-zero": "$0 (由国内总公司直接承担)",
        "table-td-expenses": "业务运营杂费",
        "table-td-exp-zero": "$0 (由国内总公司直接承担)",
        "table-td-corpnet": "公司层面净利润",
        "table-divider-tax": "税收扣除层级",
        "table-td-corptax": "加国公司税 (享受小企业税率)",
        "table-td-perstaxable": "个人应纳税所得额",
        "table-td-taxpaid": "个人所得税已缴纳",
        "table-td-nettotal": "总净到手财富 (个人到手 + 公司留存)",
        "table-td-control": "与客户关系",
        "table-td-control-low": "直接",
        "table-td-control-high": "直接",
        "table-td-control-none": "间接",
        "cb-card-title": "中加跨国转移定价与出口退税优化器",
        "cb-sec-title": "国际贸易条件与税率",
        "cb-china-cost": "国内生产成本 (FOB中国离岸价 - 折合加元)",
        "cb-china-cost-help": "国内工厂直接生产与内陆包装的总成本。",
        "cb-invoice-price": "开给加拿大公司的发票价 (即转移定价 - 加元)",
        "cb-invoice-price-help": "国内供应商卖给您加拿大公司的申报单价。调整此价格可决定利润留在中加哪一侧。",
        "cb-china-vat": "国内增值税出口退税率 %",
        "cb-china-vat-help": "中国政府对出口铝制品的退税。提高此发票额可以在国内获得更多退税款。",
        "cb-canada-sell": "加拿大本地最终售价 (加元)",
        "cb-canada-sell-help": "加拿大采购商支付给您公司的完税销售价格。",
        "cb-vis-title": "单件利润分成结构与中加总税收",
        "cb-node-cn": "🇨🇳 出口方 (中国工厂)",
        "cb-node-cn-sub": "中国账面毛利 + 出口增值税退税",
        "cb-arrow-tp": "报关发票价 (TP):",
        "cb-node-ca": "🇨🇦 进口分销商 (加拿大公司)",
        "cb-node-ca-sub": "扣除本地费用与公司所得税前利润",
        "cb-sum-title": "全球双边税收优化摘要 (单件)",
        "cb-sum-rev": "加拿大销售售价:",
        "cb-sum-cn": "中国出口端净毛利 (含退税):",
        "cb-sum-ca": "加拿大进口端毛利 (本地费用前):",
        "cb-sum-tax": "中加两地总实缴税额:",
        "cb-btn-show-details": "📋 显示具体计算公式",
        "cb-btn-hide-details": "📋 隐藏具体计算公式",
        "cb-det-cn-title": "🇨🇳 中国工厂计算公式",
        "cb-det-cn-pretax": "1. 税前利润:",
        "cb-det-cn-tax": "2. 企业所得税 (25%):",
        "cb-det-cn-rebate": "3. 出口退税额 (13%):",
        "cb-det-cn-net": "中国净留存利润:",
        "cb-det-ca-title": "🇨🇦 加拿大公司计算公式",
        "cb-det-ca-pretax": "1. 加国公司毛利:",
        "cb-det-ca-tax": "2. 加国公司税 (12.2%):",
        "cb-det-ca-net": "加拿大净留存利润:",
        "cb-guide-title": "跨境贸易转移定价策略指南",
        "cb-guide-a-title": "场景 A：利润倾斜至中国（做高发票价）",
        "cb-guide-a-how": "方法：国内工厂以较高的报关发票价格卖给加拿大公司（例如发票开 $70 而不是 $45）。",
        "cb-guide-a-desc": "优势：直接放大了**中国出口退税**的计算基数，并且可以利用中国对高新技术企业或符合小微企业标准的所得税优惠率。适合国内需要留存资金扩大生产、或者人民币对加元走势有利的时期。",
        "cb-guide-b-title": "场景 B：利润保留在加拿大（做低发票价）",
        "cb-guide-b-how": "方法：国内工厂以接近实际生产成本的低发票价报关给加拿大（例如发票开 $35）。",
        "cb-guide-b-desc": "优势：把主要利润留在加拿大有限公司中。加拿大有限公司 active business 在小微企业减免额度内仅按 **12.2%** 征税，适合用于积累加元、在当地建立库存、或在加拿大发放个人薪资与分红。",
        "chk-card-title": "您的首笔测试试单蓝图",
        "chk-card-desc": "在设立繁琐的公司主体前，以个人独资企业或销售代表形式跑通一笔试单的操作步骤指南。",
        "chk-step1": "步骤 1：核对出口政策与HS商品编码 (国内端)",
        "chk-step2": "步骤 2：加拿大进口资质设置 (个人独资模式)",
        "chk-step3": "步骤 3：与加拿大客户草签销售合同并收定金",
        "chk-step4": "步骤 4：中国工厂发货、报关及最终结算",
        "chk-btn-reset": "重置试单清单进度",
        "guide-card-title": "CPA 专业税务与财务合规指南",
        "guide-card-desc": "作为专业会计师，您精通会计电算化与审计流程，这极大降低了设立公司的门槛。但在跨国架构中，请特别注意以下专业规则：",
        "guide-psb-title": "个人服务业务 (PSB) 雇员风险认定",
        "guide-psb-desc1": "如果您设立了有限公司，但实际运营只服务国内公司一家，没有其他客户，且工作性质和雇员一致，加拿大税局（CRA）会判定您的公司属于 **PSB (Personal Services Business)**。",
        "guide-psb-li1": "税务惩罚：您将丧失小微企业税收减免（SBD），企业所得税率直接飙升至 ~44.5%（安大略省），且除了您个人的工资支出外，其他任何差旅、办公费用都不允许在公司税前列支扣除。",
        "guide-psb-li2": "规避策略：确保您的公司扮演的是“分销商”角色（即自行承担货品所有权和库存风险，购进再卖出，而不是纯佣金代理人）。并逐渐扩展多方客户源，强化公司的独立承运状态。",
        "guide-gst-title": "GST/HST 消费税的自愿登记优势",
        "guide-gst-desc1": "在加拿大，如果连续4个季度内应税销售额不超过 $30,000 加元，被定义为小额交易商，不需要强制登记并收取销售税。",
        "guide-gst-li1": "自愿登记：建议在进行第一单试单前就主动到CRA网站上注册并获得 GST/HST 账户。",
        "guide-gst-li2": "核心原因：您作为进口商将货物拉进加拿大海关时，边境服务局（CBSA）会向您征收 5% 的进口环节 GST。如果您登记了税号，就可以在以后的申报中全额申请 Input Tax Credit (ITC) 退税，把它收回来；如果不登记，这 5% 的海关消费税将直接变为无法收回的经营成本。",
        "guide-admin-title": "中加国际贸易行政流程三大基石",
        "guide-admin-c1-title": "1. 加拿大商业注册号 (BN)",
        "guide-admin-c1-desc": "由加拿大税局（CRA）核发统一商业标识，独资身份在线即可申请（需10分钟）。",
        "guide-admin-c2-title": "2. 进出口账户编码 (RM0001)",
        "guide-admin-c2-desc": "在您的BN编号下激活进出口特殊账户代码（RM0001）。报关行代您在加拿大海关清关时必须出示此进出口账户代号。",
        "guide-admin-c3-title": "3. 专业报关行 (Customs Broker)",
        "guide-admin-c3-desc": "指定一家加拿大报关代理商（如FedEx或Clearit）代理您办理清关。由他们统筹海关申报单、代缴关税和海关增值税。"
    }
};

/* =========================================================================
   0.2. THEME ENGINE (DARK / LIGHT MODE)
   ========================================================================= */
let currentTheme = 'dark';

function initTheme() {
    const themeButtons = document.querySelectorAll('.theme-toggle-btn');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('active-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
        currentTheme = savedTheme;
    }
    
    // Apply theme
    setTheme(currentTheme, false);
    
    themeButtons.forEach(btn => {
        if (btn.getAttribute('data-theme') === currentTheme) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        btn.addEventListener('click', () => {
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const selectedTheme = btn.getAttribute('data-theme');
            setTheme(selectedTheme);
        });
    });
}

function setTheme(theme, save = true) {
    currentTheme = theme;
    if (save) {
        localStorage.setItem('active-theme', theme);
    }
    
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
    
    // Redraw simulator chart
    if (typeof updateSimulatorCalculations === 'function') {
        updateSimulatorCalculations();
    }
}

/* =========================================================================
   1. MULTILINGUAL (i18n) ENGINE
   ========================================================================= */
let currentLang = 'en';

function initLanguage() {
    const langButtons = document.querySelectorAll('.lang-toggle-btn');
    
    // Load saved language
    const savedLang = localStorage.getItem('active-lang');
    if (savedLang === 'en' || savedLang === 'zh') {
        currentLang = savedLang;
    }
    
    // Set active button
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        btn.addEventListener('click', () => {
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const selectedLang = btn.getAttribute('data-lang');
            setLanguage(selectedLang);
        });
    });
    
    // Run language setup on load
    setLanguage(currentLang, false);
}

function setLanguage(lang, updateUI = true) {
    currentLang = lang;
    localStorage.setItem('active-lang', lang);
    
    // Translate static elements
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dictionary[lang] && dictionary[lang][key]) {
            el.innerHTML = dictionary[lang][key];
        }
    });

    // Translate editable elements
    const selector = EDITABLE_SELECTORS.join(', ') + ', [contenteditable]';
    const editables = document.querySelectorAll(selector);
    editables.forEach((el, index) => {
        const elId = el.id || `auto-edit-${index}`;
        el.id = elId;
        const key = `editable-text-${lang}-${elId}`;
        const savedValue = localStorage.getItem(key);
        if (savedValue !== null && !savedValue.includes('MYMEMORY WARNING')) {
            el.innerHTML = savedValue;
        } else {
            if (savedValue !== null) {
                localStorage.removeItem(key);
            }
            // Fallback to data-text attributes
            const defaultValue = el.getAttribute(`data-text-${lang}`) || el.getAttribute('data-text-en') || el.innerHTML;
            el.innerHTML = defaultValue;
        }
    });

    // Translate password input placeholder
    const pwInput = document.getElementById('password-input');
    if (pwInput) {
        pwInput.placeholder = lang === 'zh' ? '输入密码' : 'Enter Password';
    }

    // Translate password error message if visible
    const pwError = document.getElementById('password-error');
    if (pwError && pwError.style.display !== 'none') {
        pwError.textContent = dictionary[lang]["lock-error-wrong"] || 'Incorrect password.';
    }

    // Translate checklist if initiated
    if (typeof renderChecklist === 'function' && currentChecklistData) {
        renderChecklist(currentChecklistData);
    }
    
    // Update dynamic calculations labels
    if (updateUI) {
        updateSimulatorCalculations();
        updateCrossBorderCalculations();
    }
}

/* =========================================================================
   2. NAVIGATION TAB SYSTEM
   ========================================================================= */
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            navButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
            
            // Re-render chart if switching to simulator to ensure proper dimensions
            if (targetTab === 'simulator') {
                updateSimulatorCalculations();
            }
        });
    });
}

/* =========================================================================
   3. FINANCIAL CALCULATOR & SIMULATOR
   ========================================================================= */
// 2026 Ontario Combined Personal Marginal Income Tax Bracket Approximation
function calculateOntarioPersonalTax(income) {
    if (income <= 0) return 0;
    
    const personalExemption = 15000;
    if (income <= personalExemption) return 0;

    let taxableIncome = income - personalExemption;
    let tax = 0;

    const brackets = [
        { limit: 35000, rate: 0.20 },      // Up to $50k total
        { limit: 50000, rate: 0.305 },     // Up to $100k total
        { limit: 55000, rate: 0.434 },     // Up to $155k total
        { limit: 65000, rate: 0.482 },     // Up to $220k total
        { limit: Infinity, rate: 0.535 }   // Over $220k total
    ];

    let prevLimit = 0;
    for (const b of brackets) {
        const range = b.limit;
        if (taxableIncome > range) {
            tax += range * b.rate;
            taxableIncome -= range;
        } else {
            tax += taxableIncome * b.rate;
            break;
        }
    }
    return tax;
}

function initSimulator() {
    const inputs = [
        'input-cpa-salary',
        'slider-sales',
        'slider-margin',
        'slider-expenses',
        'slider-agent-base',
        'slider-agent-comm'
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => {
                updateSliderLabel(id);
                updateSimulatorCalculations();
            });
        }
    });

    // Synchronize labels with current slider values on load
    inputs.forEach(id => updateSliderLabel(id));

    updateSimulatorCalculations();
}

function updateSliderLabel(id) {
    if (id === 'input-cpa-salary') return;
    
    const slider = document.getElementById(id);
    const labelId = id.replace('slider-', 'val-');
    const label = document.getElementById(labelId);
    
    if (label && slider) {
        let value = parseFloat(slider.value);
        if (id === 'slider-sales' || id === 'slider-agent-base') {
            label.textContent = '$' + value.toLocaleString();
        } else if (id === 'slider-expenses') {
            label.textContent = value.toFixed(1) + '%';
        } else if (id === 'slider-margin' || id === 'slider-agent-comm') {
            label.textContent = value.toFixed(id === 'slider-agent-comm' ? 2 : 0) + '%';
        } else if (id === 'slider-china-cost' || id === 'slider-invoice-price' || id === 'slider-canada-sell') {
            label.textContent = '$' + value.toFixed(2);
        } else if (id === 'slider-china-vat') {
            label.textContent = value.toFixed(0) + '%';
        }
    }
}

function updateSimulatorCalculations() {
    const cpaSalary = parseFloat(document.getElementById('input-cpa-salary').value) || 0;
    const grossSales = parseFloat(document.getElementById('slider-sales').value);
    const marginPercent = parseFloat(document.getElementById('slider-margin').value) / 100;
    const expenseRate = parseFloat(document.getElementById('slider-expenses').value) / 100;
    const expenses = (grossSales * expenseRate) + 1000;
    const agentBase = parseFloat(document.getElementById('slider-agent-base').value);
    const agentCommRate = parseFloat(document.getElementById('slider-agent-comm').value) / 100;

    const cpaTax = calculateOntarioPersonalTax(cpaSalary);
    const cpaNet = cpaSalary - cpaTax;

    const employeeGross = agentBase + (grossSales * agentCommRate);
    const employeeTax = calculateOntarioPersonalTax(employeeGross);
    const employeeNet = employeeGross - employeeTax;

    const businessProfit = (grossSales * marginPercent) - expenses;
    const solePropGross = Math.max(0, businessProfit);
    const solePropTax = calculateOntarioPersonalTax(solePropGross);
    const solePropNet = solePropGross - solePropTax;

    const corpTaxRate = 0.122;
    const corpProfit = Math.max(0, businessProfit);
    const corpTaxPaid = corpProfit * corpTaxRate;
    const corpAfterTaxProfit = corpProfit - corpTaxPaid;

    const personalDraw = Math.min(60000, corpProfit);
    const adjustedCorpProfit = Math.max(0, corpProfit - personalDraw);
    const adjustedCorpTax = adjustedCorpProfit * corpTaxRate;
    const corporateRetainedEarnings = adjustedCorpProfit - adjustedCorpTax;

    const drawTax = calculateOntarioPersonalTax(personalDraw);
    const drawNet = personalDraw - drawTax;

    const totalCorpValue = drawNet + corporateRetainedEarnings;

    // Update Cards
    document.getElementById('net-cpa').textContent = '$' + Math.round(cpaNet).toLocaleString();
    document.getElementById('net-corp').textContent = '$' + Math.round(totalCorpValue).toLocaleString();
    document.getElementById('net-employee').textContent = '$' + Math.round(employeeNet).toLocaleString();

    // Translate dynamic sub-labels depending on current language selection
    const personalDrawLabel = currentLang === 'zh' ? '个人提取' : 'Personal Draw';
    const retainedLabel = currentLang === 'zh' ? '公司留存' : 'Retained in Corp';
    document.getElementById('corp-tax-note').innerHTML = `${personalDrawLabel}: $${Math.round(drawNet).toLocaleString()} <br> ${retainedLabel}: $${Math.round(corporateRetainedEarnings).toLocaleString()}`;

    // Update Breakdown Table
    document.getElementById('td-prop-revenue').textContent = '$' + grossSales.toLocaleString();
    document.getElementById('td-corp-revenue').textContent = '$' + grossSales.toLocaleString();
    document.getElementById('td-emp-revenue').textContent = '$' + grossSales.toLocaleString() + (currentLang === 'zh' ? ' (达成销售)' : ' (Sales generated)');

    const cogs = grossSales * (1 - marginPercent);
    document.getElementById('td-prop-cogs').textContent = '-$' + Math.round(cogs).toLocaleString();
    document.getElementById('td-corp-cogs').textContent = '-$' + Math.round(cogs).toLocaleString();
    document.getElementById('td-prop-expenses').textContent = '-$' + expenses.toLocaleString();
    document.getElementById('td-corp-expenses').textContent = '-$' + expenses.toLocaleString();

    document.getElementById('td-corp-net-profit').textContent = '$' + Math.round(corpProfit).toLocaleString();
    document.getElementById('td-corp-tax').textContent = '-$' + Math.round(corpTaxPaid).toLocaleString();

    document.getElementById('td-prop-taxable').textContent = '$' + Math.round(solePropGross).toLocaleString();
    document.getElementById('td-corp-taxable').textContent = '$' + Math.round(corpAfterTaxProfit).toLocaleString() + (currentLang === 'zh' ? ' (分红基数)' : ' (Dividend Base)');
    document.getElementById('td-emp-taxable').textContent = '$' + Math.round(employeeGross).toLocaleString();

    document.getElementById('td-prop-tax').textContent = '-$' + Math.round(solePropTax).toLocaleString();
    
    const combinedCorpTax = adjustedCorpTax + drawTax;
    document.getElementById('td-corp-pers-tax').textContent = '-$' + Math.round(combinedCorpTax).toLocaleString() + (currentLang === 'zh' ? ' (综合折算)' : ' (Combined)');
    document.getElementById('td-emp-tax').textContent = '-$' + Math.round(employeeTax).toLocaleString();

    document.getElementById('td-prop-net').textContent = '$' + Math.round(solePropNet).toLocaleString();
    document.getElementById('td-corp-net').textContent = '$' + Math.round(totalCorpValue).toLocaleString();
    document.getElementById('td-emp-net').textContent = '$' + Math.round(employeeNet).toLocaleString();

    // Recommendation logic banner
    const banner = document.getElementById('recommendation-banner');
    const bannerText = banner.querySelector('.banner-text');

    if (totalCorpValue > employeeNet && totalCorpValue > cpaNet) {
        banner.className = 'banner banner-accent';
        banner.querySelector('.banner-icon').textContent = '🎯';
        const diff = Math.round(totalCorpValue - employeeNet);
        if (currentLang === 'zh') {
            bannerText.innerHTML = `<h3>官方建议：注册并建立加拿大公司运作</h3>
            <p>在 $${grossSales.toLocaleString()} 销售额下，公司化运营比作为雇员销售代表将多为您创造 <strong>$${diff.toLocaleString()} 的净财富</strong>，并且这更利于您维系更紧密的客户关系，因为您可以立即响应他们的需求。</p>`;
        } else {
            bannerText.innerHTML = `<h3>Recommendation: Incorporate (Canada Corp)</h3>
            <p>At $${grossSales.toLocaleString()} sales, your corporation generates <strong>$${diff.toLocaleString()} more net wealth</strong> than being an employee sales agent, plus it's easier to cultivate closer client relationships by responding to their requests immediately.</p>`;
        }
    } else if (employeeNet > totalCorpValue && employeeNet > cpaNet) {
        banner.className = 'banner banner-accent';
        banner.querySelector('.banner-icon').textContent = '💼';
        const diff = Math.round(employeeNet - totalCorpValue);
        if (currentLang === 'zh') {
            bannerText.innerHTML = `<h3>官方建议：先以国内公司直属代表模式启动</h3>
            <p>在 $${grossSales.toLocaleString()} 销售规模下，底薪加佣金形式比您自己买断库存垫资多赚取 <strong>$${diff.toLocaleString()}</strong> 的个税后净到手。这能零风险试水，缺点是损失客户控制权。</p>`;
        } else {
            bannerText.innerHTML = `<h3>Recommendation: Start as Employee Sales Rep</h3>
            <p>At $${grossSales.toLocaleString()} sales, commission plus base salary is more profitable by <strong>$${diff.toLocaleString()}</strong> than buying inventory directly. This is a low-risk option to start with, though you sacrifice customer control.</p>`;
        }
    } else {
        banner.className = 'banner banner-accent';
        banner.querySelector('.banner-icon').textContent = '📈';
        const diff = Math.round(cpaNet - Math.max(totalCorpValue, employeeNet));
        if (currentLang === 'zh') {
            bannerText.innerHTML = `<h3>官方建议：继续持有 CPA 会计主业，兼职跑首笔试单</h3>
            <p>您的CPA工资净到手仍比创业高出 <strong>$${diff.toLocaleString()}</strong>。强烈建议您维持本职工作，以独资身份在兼职跑1-2个小试单，低成本验证需求。</p>`;
        } else {
            bannerText.innerHTML = `<h3>Recommendation: Retain CPA Job & Run Small Trial Orders</h3>
            <p>Your CPA salary remains your highest paying option by <strong>$${diff.toLocaleString()}</strong>. We advise running 1-2 small trial orders on the side as a Sole Proprietor to validate demand before leaving your job.</p>`;
        }
    }

    renderChart(cpaNet, marginPercent, expenses, agentBase, agentCommRate, corpTaxRate);
}

/* =========================================================================
   4. SVG CHART RENDERER
   ========================================================================= */
function renderChart(cpaNet, marginPercent, expenses, agentBase, agentCommRate, corpTaxRate) {
    const svg = document.getElementById('income-chart');
    if (!svg) return;
    
    svg.innerHTML = '';
    
    const width = 600;
    const height = 250;
    const padding = { top: 20, right: 30, bottom: 40, left: 60 };
    
    const xMin = 10000;
    const xMax = 600000;
    const yMin = 0;
    const yMax = 250000;

    function getX(val) {
        return padding.left + ((val - xMin) / (xMax - xMin)) * (width - padding.left - padding.right);
    }
    
    function getY(val) {
        return padding.top + (1 - (val - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);
    }

    // Grid lines & labels
    const numYTicks = 5;
    for (let i = 0; i <= numYTicks; i++) {
        const yVal = yMin + (yMax - yMin) * (i / numYTicks);
        const yPos = getY(yVal);
        
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('x1', padding.left);
        gridLine.setAttribute('y1', yPos);
        gridLine.setAttribute('x2', width - padding.right);
        gridLine.setAttribute('y2', yPos);
        gridLine.setAttribute('stroke', 'var(--grid-color)');
        gridLine.setAttribute('stroke-width', '1');
        svg.appendChild(gridLine);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', padding.left - 10);
        text.setAttribute('y', yPos + 4);
        text.setAttribute('fill', '#64748b');
        text.setAttribute('font-size', '10');
        text.setAttribute('text-anchor', 'end');
        text.textContent = '$' + (yVal / 1000) + 'k';
        svg.appendChild(text);
    }

    const numXTicks = 5;
    for (let i = 0; i <= numXTicks; i++) {
        const xVal = xMin + (xMax - xMin) * (i / numXTicks);
        const xPos = getX(xVal);
        
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('x1', xPos);
        gridLine.setAttribute('y1', padding.top);
        gridLine.setAttribute('x2', xPos);
        gridLine.setAttribute('y2', height - padding.bottom);
        gridLine.setAttribute('stroke', 'var(--grid-color)');
        gridLine.setAttribute('stroke-width', '1');
        svg.appendChild(gridLine);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', xPos);
        text.setAttribute('y', height - padding.bottom + 18);
        text.setAttribute('fill', '#64748b');
        text.setAttribute('font-size', '10');
        text.setAttribute('text-anchor', 'middle');
        text.textContent = '$' + (xVal / 1000) + 'k';
        svg.appendChild(text);
    }

    let cpaPoints = [];
    let employeePoints = [];
    let corpPoints = [];
    
    const steps = 30;
    for (let i = 0; i <= steps; i++) {
        const sales = xMin + (xMax - xMin) * (i / steps);
        
        cpaPoints.push({x: getX(sales), y: getY(cpaNet)});
        
        const empGross = agentBase + (sales * agentCommRate);
        const empNet = empGross - calculateOntarioPersonalTax(empGross);
        employeePoints.push({x: getX(sales), y: getY(empNet)});
        
        const profit = (sales * marginPercent) - expenses;
        const corpTaxableDraw = Math.min(60000, Math.max(0, profit));
        const adjustedProfit = Math.max(0, profit - corpTaxableDraw);
        const retained = adjustedProfit * (1 - corpTaxRate);
        const finalCorpVal = (corpTaxableDraw - calculateOntarioPersonalTax(corpTaxableDraw)) + retained;
        
        corpPoints.push({x: getX(sales), y: getY(finalCorpVal)});
    }

    function drawPath(points, color, strokeWidth = 2.5, dashed = false) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        let d = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            d += ` L ${points[i].x} ${points[i].y}`;
        }
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', strokeWidth);
        if (dashed) {
            path.setAttribute('stroke-dasharray', '5,5');
        }
        svg.appendChild(path);
    }

    drawPath(cpaPoints, '#64748b', 1.5, true);
    drawPath(employeePoints, '#ef4444', 2.5);
    drawPath(corpPoints, '#0ea5e9', 3);
}

/* =========================================================================
   5. CROSS-BORDER TAX CALCULATOR
   ========================================================================= */
function initCrossBorder() {
    const inputs = [
        'slider-china-cost',
        'slider-invoice-price',
        'slider-china-vat',
        'slider-canada-sell'
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => {
                validateCrossBorderLimits(id);
                updateSliderLabel(id);
                updateCrossBorderCalculations();
            });
        }
    });

    // Toggle button for formula details
    const toggleBtn = document.getElementById('btn-toggle-cb-details');
    const detailsPanel = document.getElementById('cb-details-panel');
    if (toggleBtn && detailsPanel) {
        toggleBtn.addEventListener('click', () => {
            detailsPanel.classList.toggle('hidden');
            const isHidden = detailsPanel.classList.contains('hidden');
            const textKey = isHidden ? 'cb-btn-show-details' : 'cb-btn-hide-details';
            const labelText = document.getElementById('lbl-toggle-details-text');
            if (labelText) {
                labelText.setAttribute('data-i18n', textKey);
                labelText.textContent = dictionary[currentLang] && dictionary[currentLang][textKey] ? dictionary[currentLang][textKey] : (isHidden ? "📋 Show Calculation Formulas" : "📋 Hide Calculation Formulas");
            }
        });
    }

    updateCrossBorderCalculations();
}

function validateCrossBorderLimits(activeId) {
    const chinaCost = document.getElementById('slider-china-cost');
    const invoicePrice = document.getElementById('slider-invoice-price');
    const canadaSell = document.getElementById('slider-canada-sell');
    
    let costVal = parseFloat(chinaCost.value);
    let invVal = parseFloat(invoicePrice.value);
    let sellVal = parseFloat(canadaSell.value);

    if (activeId === 'slider-china-cost') {
        if (invVal < costVal) {
            invoicePrice.value = costVal;
            updateSliderLabel('slider-invoice-price');
        }
    } else if (activeId === 'slider-invoice-price') {
        if (invVal < costVal) {
            chinaCost.value = invVal;
            updateSliderLabel('slider-china-cost');
        }
        if (invVal > sellVal) {
            canadaSell.value = invVal;
            updateSliderLabel('slider-canada-sell');
        }
    } else if (activeId === 'slider-canada-sell') {
        if (sellVal < invVal) {
            invoicePrice.value = sellVal;
            updateSliderLabel('slider-invoice-price');
        }
    }
}

function updateCrossBorderCalculations() {
    const chinaCost = parseFloat(document.getElementById('slider-china-cost').value);
    const invoicePrice = parseFloat(document.getElementById('slider-invoice-price').value);
    const rebateRate = parseFloat(document.getElementById('slider-china-vat').value) / 100;
    const canadaSell = parseFloat(document.getElementById('slider-canada-sell').value);

    const chinaTaxRate = 0.25;
    const canadaCorpTaxRate = 0.122;

    // China Side
    const chinaPreTaxProfit = Math.max(0, invoicePrice - chinaCost);
    const chinaIncomeTax = chinaPreTaxProfit * chinaTaxRate;
    const vatRebateRefund = invoicePrice * rebateRate;
    const netChinaUnitProfit = chinaPreTaxProfit - chinaIncomeTax + vatRebateRefund;

    // Canada Side
    const netCanadaPreTaxProfit = Math.max(0, canadaSell - invoicePrice);
    const canadaCorpTax = netCanadaPreTaxProfit * canadaCorpTaxRate;
    const netCanadaUnitProfit = netCanadaPreTaxProfit - canadaCorpTax;

    // Combined
    const totalUnitRevenue = canadaSell;
    const globalTaxPaid = chinaIncomeTax + canadaCorpTax - vatRebateRefund;

    // Update UI
    document.getElementById('node-china-profit').textContent = '+$' + netChinaUnitProfit.toFixed(2) + ' / unit';
    document.getElementById('node-canada-profit').textContent = '+$' + netCanadaUnitProfit.toFixed(2) + ' / unit';
    document.getElementById('tp-arrow-val').textContent = '$' + invoicePrice.toFixed(2);

    document.getElementById('sum-unit-rev').textContent = '$' + totalUnitRevenue.toFixed(2);
    document.getElementById('sum-china-margin').textContent = '$' + netChinaUnitProfit.toFixed(2);
    document.getElementById('sum-canada-margin').textContent = '$' + netCanadaPreTaxProfit.toFixed(2);
    
    // Dynamic tax node note formatting
    const cnSubNode = document.getElementById('cb-node-cn-sub');
    const caSubNode = document.getElementById('cb-node-ca-sub');
    if (cnSubNode) cnSubNode.textContent = currentLang === 'zh' ? `利润 + ${Math.round(rebateRate * 100)}% 出口退税` : `Profit + ${Math.round(rebateRate * 100)}% VAT rebate`;
    if (caSubNode) caSubNode.textContent = currentLang === 'zh' ? '扣税及费用前分销利润' : 'Before local taxes & expenses';

    const taxEl = document.getElementById('sum-global-tax');
    taxEl.textContent = '$' + globalTaxPaid.toFixed(2);
    if (globalTaxPaid < 0) {
        taxEl.className = 'text-success font-bold';
        taxEl.textContent = '-$' + Math.abs(globalTaxPaid).toFixed(2) + (currentLang === 'zh' ? ' (综合净退税)' : ' (Net Tax Refund)');
    } else {
        taxEl.className = 'text-danger font-bold';
    }

    // Update detailed calculation formula strings dynamically
    const detCnPretaxVal = document.getElementById('det-cn-pretax-val');
    const detCnTaxVal = document.getElementById('det-cn-tax-val');
    const detCnRebateVal = document.getElementById('det-cn-rebate-val');
    const detCnNetVal = document.getElementById('det-cn-net-val');
    
    const detCaPretaxVal = document.getElementById('det-ca-pretax-val');
    const detCaTaxVal = document.getElementById('det-ca-tax-val');
    const detCaNetVal = document.getElementById('det-ca-net-val');

    if (detCnPretaxVal) detCnPretaxVal.textContent = `$${invoicePrice.toFixed(2)} - $${chinaCost.toFixed(2)} = $${chinaPreTaxProfit.toFixed(2)}`;
    if (detCnTaxVal) detCnTaxVal.textContent = `$${chinaPreTaxProfit.toFixed(2)} × 25% = $${chinaIncomeTax.toFixed(2)}`;
    if (detCnRebateVal) detCnRebateVal.textContent = `$${invoicePrice.toFixed(2)} × ${(rebateRate*100).toFixed(0)}% = $${vatRebateRefund.toFixed(2)}`;
    if (detCnNetVal) detCnNetVal.textContent = `$${chinaPreTaxProfit.toFixed(2)} - $${chinaIncomeTax.toFixed(2)} + $${vatRebateRefund.toFixed(2)} = $${netChinaUnitProfit.toFixed(2)}`;

    if (detCaPretaxVal) detCaPretaxVal.textContent = `$${canadaSell.toFixed(2)} - $${invoicePrice.toFixed(2)} = $${netCanadaPreTaxProfit.toFixed(2)}`;
    if (detCaTaxVal) detCaTaxVal.textContent = `$${netCanadaPreTaxProfit.toFixed(2)} × 12.2% = $${canadaCorpTax.toFixed(2)}`;
    if (detCaNetVal) detCaNetVal.textContent = `$${netCanadaPreTaxProfit.toFixed(2)} - $${canadaCorpTax.toFixed(2)} = $${netCanadaUnitProfit.toFixed(2)}`;
}

/* =========================================================================
   6. BILINGUAL TRIAL ORDER CHECKLIST
   ========================================================================= */
const initialChecklistData = [
    { id: 1, category: 1, titleEn: "Confirm HS Code of Aluminum Goods", descEn: "Identify standard HS Codes (e.g. 7615.10 for aluminum caps) to check customs tariff and export duties.", titleZh: "核对铝制品的 HS 海关编码", descZh: "确定产品对应的HS海关商品编码（例如铝盖7615.10）以检查关税率和出口限制。" },
    { id: 2, category: 1, titleEn: "Verify VAT Export Rebate eligibility", descEn: "Ask the China supplier to verify if their export division gets the full 13% export VAT rebate from the Chinese tax bureau.", titleZh: "核实供应商的增值税出口退税资质", descZh: "向国内厂商确认其出口部门是否能向中国税局申请享受13%的全额增值税出口退税。" },
    { id: 3, category: 1, titleEn: "Finalize Trade terms (FOB or CIF)", descEn: "Establish who handles ocean shipping to the Canadian port (FOB means supplier delivers to port in China, you handle the rest).", titleZh: "确立交货条款 (FOB 或 CIF)", descZh: "商定谁负责订舱海运至加拿大港口（FOB意为工厂送达国内码头，您负责后续海运及进口清关）。" },
    
    { id: 4, category: 2, titleEn: "Obtain personal Business Number (BN)", desc: "Register a Sole Proprietor business number with the CRA (takes 10 mins online on CRA site).", titleZh: "免费申请个人商业登记号 (BN)", descZh: "在加拿大税局（CRA）官网上几分钟即可在线注册个人独资的BN商业号码。" },
    { id: 5, category: 2, titleEn: "Add Import/Export account (RM0001)", descEn: "Add the RM program identifier to your BN so you can import goods legally into Canada.", titleZh: "开通进出口商项目账户 (RM0001)", descZh: "在您的个人商业号BN下激活进出口代码（RM0001），这是海关清关时必须出具的进口税号。" },
    { id: 6, category: 2, titleEn: "Register for GST/HST voluntarily", descEn: "Sign up early so you can claim back the 5% GST paid at the border as an Input Tax Credit.", titleZh: "自愿申请登记 GST/HST 消费税税号", descZh: "尽快登记，从而在报税时全额以 Input Tax Credit (ITC) 的形式退回清关时垫付的5%海关消费税。" },
    
    { id: 7, category: 3, titleEn: "Negotiate purchase contract with factory", descEn: "Verify lead times, payment milestones (usually 30% deposit, 70% before bill of lading release).", titleZh: "与国内工厂签署采购合同", descZh: "明确生产排产交期和付款节点（一般为30%订金启动生产，尾款70%凭发货提单放单）。" },
    { id: 8, category: 3, titleEn: "Collect buyer purchase order & deposit", descEn: "Secure your first buyer and request a deposit to self-finance the inventory purchase.", titleZh: "锁定制品买家订单与定金", descZh: "锁定您的第一位加拿大本地B2B买家，并争取收取一定数额的定金，实现轻资产流转开工。" },
    { id: 9, category: 3, titleEn: "Draft simple sales contract", descEn: "Write down specifications, price, delivery date, and penalty clauses for delay.", titleZh: "拟定简易加国销售合同", descZh: "书面明确货品规格参数、交货单价、完税交期和延迟交付的违约条款。" },
    
    { id: 10, category: 4, titleEn: "Initiate manufacture & pay deposit", descEn: "Send the deposit payment to China. Ensure money matches export invoice values.", titleZh: "支付货款订金启动排产", descZh: "向国内工厂汇出30%电汇定金，确保汇款记录与出口申报形式发票一致。" },
    { id: 11, category: 4, titleEn: "Appoint Canadian Customs Broker", descEn: "Share your RM0001 account with a broker to handle CBSA clearance when the cargo docks.", titleZh: "正式委托专业清关报关行", descZh: "挑选并授权报关行（如Clearit或FedEx），提供您的RM0001号，以便货物到港时进行自动代理申报。" },
    { id: 12, category: 4, titleEn: "Clear goods & deliver to customer", descEn: "Pay broker fee, import GST, and transport the caps/wrappers to the buyer's warehouse.", titleZh: "海关清关、提货并送达仓库", descZh: "缴清关税和海关进口GST消费税，提货出港并安排货运送至客户仓库。" },
    { id: 13, category: 4, titleEn: "Issue sales invoice & collect balance", descEn: "Bill the customer, collect the remaining funds, and measure net cash margin.", titleZh: "开出正式销售发票并回收合同尾款", descZh: "给加拿大客户发出正式销售发票，收回70%尾款资金，清算该笔试单的净现金流回报。" }
];

let currentChecklistData = [];

function initChecklist() {
    let savedData = localStorage.getItem('solopreneur_checklist');
    currentChecklistData = savedData ? JSON.parse(savedData) : JSON.parse(JSON.stringify(initialChecklistData));

    // Hot patch data structures if loaded stale structure
    if (savedData && currentChecklistData.length !== initialChecklistData.length) {
        currentChecklistData = JSON.parse(JSON.stringify(initialChecklistData));
    }

    renderChecklist(currentChecklistData);

    const resetBtn = document.getElementById('btn-reset-checklist');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const confirmMsg = currentLang === 'zh' ? '确定要重置所有试单清单的进度吗？' : 'Are you sure you want to reset all checklist progress?';
            if (confirm(confirmMsg)) {
                currentChecklistData = JSON.parse(JSON.stringify(initialChecklistData));
                saveAndRenderChecklist(currentChecklistData);
            }
        });
    }
}

function renderChecklist(data) {
    for (let catNum = 1; catNum <= 4; catNum++) {
        const container = document.getElementById(`category-${catNum}`);
        if (container) container.innerHTML = '';
    }

    let checkedCount = 0;

    data.forEach(item => {
        const container = document.getElementById(`category-${item.category}`);
        if (!container) return;

        if (item.checked) checkedCount++;

        const itemDiv = document.createElement('div');
        itemDiv.className = `checklist-item ${item.checked ? 'checked' : ''}`;
        itemDiv.setAttribute('data-id', item.id);
        
        // Show correct language title/description
        const titleText = currentLang === 'zh' ? (item.titleZh || item.titleEn) : item.titleEn;
        const descText = currentLang === 'zh' ? (item.descZh || item.descEn || item.desc) : (item.descEn || item.desc);

        itemDiv.innerHTML = `
            <input type="checkbox" ${item.checked ? 'checked' : ''}>
            <div class="checklist-text">
                <h4>${titleText}</h4>
                <p>${descText}</p>
            </div>
        `;

        itemDiv.addEventListener('click', (e) => {
            if (e.target.tagName === 'INPUT') {
                item.checked = e.target.checked;
            } else {
                item.checked = !item.checked;
            }
            saveAndRenderChecklist(data);
        });

        container.appendChild(itemDiv);
    });

    const totalCount = data.length;
    const percentage = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;
    
    const percentLabel = document.getElementById('progress-percent');
    const progressFill = document.getElementById('progress-fill');
    
    const progressSuffix = currentLang === 'zh' ? '已完成' : 'Completed';
    if (percentLabel) percentLabel.textContent = `${percentage}% ${progressSuffix}`;
    if (progressFill) progressFill.style.width = `${percentage}%`;
}

function saveAndRenderChecklist(data) {
    localStorage.setItem('solopreneur_checklist', JSON.stringify(data));
    renderChecklist(data);
}

/* =========================================================================
   7. IN-PLACE EDITING, AUTO-TRANSLATION & PERSISTENCE
   ========================================================================= */
/* =========================================================================
   7. IN-PLACE EDITING, AUTO-TRANSLATION & PERSISTENCE
   ========================================================================= */
const EDITABLE_SELECTORS = [
    'h1', 
    'h2.card-title', 
    'h3', 
    'h4', 
    'p:not(.slider-val):not(#progress-percent):not(.progress-text)', 
    'li', 
    'th', 
    'td:not([id])', 
    'label', 
    '.alert-body',
    '[contenteditable]'
];

function initEditableText() {
    const urlParams = new URLSearchParams(window.location.search);
    const isEditMode = (window.location.protocol === 'file:' && !urlParams.has('preview')) || urlParams.has('edit');
    
    const editables = document.querySelectorAll(EDITABLE_SELECTORS.join(', '));
    
    editables.forEach((el, index) => {
        // Assign a stable ID if it doesn't already have one
        const elId = el.id || `auto-edit-${index}`;
        el.id = elId;
        
        el.setAttribute('contenteditable', isEditMode ? 'true' : 'false');
        
        if (isEditMode && el.tagName.toLowerCase() === 'label') {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                el.focus();
            });
        }
        
        if (!isEditMode) return;
        
        // Retrieve language specific saved text
        const key = `editable-text-${currentLang}-${elId}`;
        const savedValue = localStorage.getItem(key);
        if (savedValue !== null && !savedValue.includes('MYMEMORY WARNING')) {
            el.innerHTML = savedValue;
        } else if (savedValue !== null) {
            localStorage.removeItem(key);
        }

        // Auto-save on typing
        el.addEventListener('input', () => {
            localStorage.setItem(key, el.innerHTML);
            
            // Auto-translate to the OTHER language if currentLang is English (as basic)
            if (currentLang === 'en') {
                autoTranslateENtoZH(elId, el.innerText);
            }
        });
    });
    
    const exportBtn = document.getElementById('btn-export-html');
    if (exportBtn) {
        exportBtn.style.display = isEditMode ? 'block' : 'none';
        if (isEditMode) {
            exportBtn.addEventListener('click', exportCustomizedHTML);
        }
    }
}

// Background Auto-Translation query
function autoTranslateENtoZH(elementId, text) {
    if (!text || text.trim() === '') return;
    
    const apiURL = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh-CN`;
    
    fetch(apiURL)
        .then(res => res.json())
        .then(data => {
            if (data && data.responseData && data.responseData.translatedText) {
                const translated = data.responseData.translatedText;
                if (translated.includes('MYMEMORY WARNING')) return;
                const zhKey = `editable-text-zh-${elementId}`;
                localStorage.setItem(zhKey, translated);
                
                // If user is currently looking at Chinese view, live update it
                if (currentLang === 'zh') {
                    const el = document.getElementById(elementId);
                    if (el) el.innerHTML = translated;
                }
            }
        })
        .catch(err => console.warn('Auto-translate API error:', err));
}

function exportCustomizedHTML() {
    const docClone = document.documentElement.cloneNode(true);
    
    const editables = docClone.querySelectorAll(EDITABLE_SELECTORS.join(', '));
    
    editables.forEach((cloneEl, index) => {
        const originalId = cloneEl.id || `auto-edit-${index}`;
        cloneEl.id = originalId;
        
        const originalEl = document.getElementById(originalId);
        if (!originalEl) return;
        
        // Fetch current active values in local storage or defaults
        const enKey = `editable-text-en-${originalId}`;
        const zhKey = `editable-text-zh-${originalId}`;
        
        let currentEn = localStorage.getItem(enKey);
        if (currentEn && currentEn.includes('MYMEMORY WARNING')) {
            localStorage.removeItem(enKey);
            currentEn = null;
        }
        if (!currentEn) {
            currentEn = originalEl.getAttribute('data-text-en');
        }

        let currentZh = localStorage.getItem(zhKey);
        if (currentZh && currentZh.includes('MYMEMORY WARNING')) {
            localStorage.removeItem(zhKey);
            currentZh = null;
        }
        if (!currentZh) {
            currentZh = originalEl.getAttribute('data-text-zh');
        }
        
        // Fallbacks
        if (!currentEn) {
            currentEn = originalEl.innerHTML;
        }
        if (!currentZh) {
            const i18nKey = originalEl.getAttribute('data-i18n');
            if (i18nKey && dictionary['zh'] && dictionary['zh'][i18nKey]) {
                currentZh = dictionary['zh'][i18nKey];
            } else {
                currentZh = originalEl.innerHTML; // fallback
            }
        }
        
        // Write the customized text back as the default values in template markup attributes
        cloneEl.setAttribute('data-text-en', currentEn);
        cloneEl.setAttribute('data-text-zh', currentZh);
        
        // Standard initial view is English
        cloneEl.innerHTML = currentEn;
        
        // Clean up temporary edit attributes for the clean HTML export
        if (originalId.startsWith('auto-edit-')) {
            cloneEl.removeAttribute('id');
        }
        cloneEl.removeAttribute('contenteditable');
    });
    
    // Reset checklists
    const checklistItems = docClone.querySelectorAll('.checklist-item');
    checklistItems.forEach(item => {
        item.classList.remove('checked');
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox) {
            checkbox.removeAttribute('checked');
            checkbox.checked = false;
        }
    });
    
    const progressFill = docClone.querySelector('#progress-fill');
    if (progressFill) progressFill.style.width = '0%';
    const progressText = docClone.querySelector('#progress-percent');
    if (progressText) progressText.textContent = '0% Completed';
    
    const exportBtn = docClone.querySelector('#btn-export-html');
    if (exportBtn) {
        exportBtn.style.display = 'none';
    }
    
    const htmlString = '<!DOCTYPE html>\n' + docClone.outerHTML;
    const blob = new Blob([htmlString], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/* =========================================================================
   9. PASSWORD PROTECTION LOGIC
   ========================================================================= */
function initPasswordGate() {
    const gate = document.getElementById('password-gate');
    const appContainer = document.querySelector('.app-container');
    const form = document.getElementById('password-form');
    const input = document.getElementById('password-input');
    const toggleBtn = document.getElementById('password-toggle-visibility');
    const rememberCheckbox = document.getElementById('password-remember');
    const errorEl = document.getElementById('password-error');

    if (!gate || !appContainer) return;

    // SHA-256 hash of "Advisor2026"
    const CORRECT_HASH = '3f36a6bf658ecf3c9d6765d9c274e0d08377d587b14f56adce8d5c7ae7834dac';

    // Check storage for existing authorization token
    const savedHash = localStorage.getItem('advisor-gate-auth') || sessionStorage.getItem('advisor-gate-auth');
    if (savedHash === CORRECT_HASH) {
        unlockApp(true);
        return;
    }

    // Toggle password visibility
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = input.getAttribute('type') === 'password';
            input.setAttribute('type', isPassword ? 'text' : 'password');
            
            if (isPassword) {
                toggleBtn.classList.add('visible');
                toggleBtn.innerHTML = `
                    <svg class="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                `;
            } else {
                toggleBtn.classList.remove('visible');
                toggleBtn.innerHTML = `
                    <svg class="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                `;
            }
        });
    }

    // Handle authentication form submit
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = input.value;
            if (!password) return;

            errorEl.style.display = 'none';
            errorEl.classList.remove('password-error-message'); // remove to trigger reflow for animation

            try {
                const hashed = await sha256(password);
                if (hashed === CORRECT_HASH) {
                    if (rememberCheckbox && rememberCheckbox.checked) {
                        localStorage.setItem('advisor-gate-auth', hashed);
                    } else {
                        sessionStorage.setItem('advisor-gate-auth', hashed);
                    }
                    unlockApp(false);
                } else {
                    // Trigger reflow to restart shake animation
                    void errorEl.offsetWidth;
                    errorEl.classList.add('password-error-message');
                    errorEl.textContent = dictionary[currentLang]["lock-error-wrong"] || 'Incorrect password.';
                    errorEl.style.display = 'block';
                    input.value = '';
                    input.focus();
                }
            } catch (err) {
                console.error('Password hashing failed:', err);
                errorEl.textContent = 'Verification error. Please try again.';
                errorEl.style.display = 'block';
            }
        });
    }

    async function sha256(message) {
        const msgBuffer = new TextEncoder().encode(message);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    function unlockApp(immediate = false) {
        if (immediate) {
            gate.style.display = 'none';
            appContainer.style.display = 'flex';
        } else {
            gate.classList.add('unlocked');
            appContainer.style.display = 'flex';
            setTimeout(() => {
                gate.style.display = 'none';
            }, 500); // 500ms matches the CSS transition length
        }
    }
}
