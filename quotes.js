// 丁元英经典语录数据 - 完整版 100+条
const quotesData = [
    // ═══════════════ 文化属性 ═══════════════
    {
        id: 1,
        category: "culture",
        categoryLabel: "文化属性",
        text: "强势文化就是遵循事物规律的文化，弱势文化就是依赖强者的道德期望破格获取的文化，也是期望救世主的文化。",
        source: "第一集",
        scene: "丁元英向芮小丹解释文化属性"
    },
    {
        id: 2,
        category: "culture",
        categoryLabel: "文化属性",
        text: "透视社会依次有三个层面：技术、制度和文化。小到一个人，大到一个国家一个民族，任何一种命运归根到底都是那种文化属性的产物。",
        source: "第十二集",
        scene: "丁元英阐述社会结构"
    },
    {
        id: 3,
        category: "culture",
        categoryLabel: "文化属性",
        text: "传统观念的死结就在一个'靠'字上。在家靠父母，出门靠朋友，靠上帝，靠菩萨，靠皇恩……就是别靠自己。",
        source: "第十五集",
        scene: "丁元英谈中国传统文化"
    },
    {
        id: 4,
        category: "culture",
        categoryLabel: "文化属性",
        text: "如果一个民族的文化从骨子里就是弱势文化属性，怎么可能去承载强势文化的政治、经济和物质？",
        source: "第二十集",
        scene: "丁元英与芮小丹深夜对话"
    },
    {
        id: 5,
        category: "culture",
        categoryLabel: "文化属性",
        text: "文化属性，是透视一个人、一个社会、一个民族的最本质的东西。",
        source: "第十二集",
        scene: "丁元英论文化"
    },
    {
        id: 6,
        category: "culture",
        categoryLabel: "文化属性",
        text: "一个国家最提气的东西，就是文化自信。没有文化自信的民族，走不远。",
        source: "第十八集",
        scene: "丁元英谈民族自信"
    },
    {
        id: 7,
        category: "culture",
        categoryLabel: "文化属性",
        text: "中国的传统文化是皇恩浩荡的文化，它的实用是以天地的无常为前提的，是需要救世主的。",
        source: "第十二集",
        scene: "丁元英批判传统文化"
    },
    {
        id: 8,
        category: "culture",
        categoryLabel: "文化属性",
        text: "不是要让人怕你，而是要让人尊重你。怕是暂时的，尊重才是长久的。",
        source: "第八集",
        scene: "丁元英谈领导力"
    },
    {
        id: 9,
        category: "culture",
        categoryLabel: "文化属性",
        text: "强势文化在武学上被称为秘笈，弱势文化因为易学、易用、易传承，所以被称为流行品。",
        source: "第十三集",
        scene: "丁元英论文化传承"
    },
    {
        id: 10,
        category: "culture",
        categoryLabel: "文化属性",
        text: "没有主，主义、主意从哪来？主无处不在，简单的说，支配人的价值取舍行为的那东西就是主。",
        source: "第十五集",
        scene: "丁元英谈主见"
    },

    // ═══════════════ 商道 ═══════════════
    {
        id: 11,
        category: "business",
        categoryLabel: "商道",
        text: "神就是道，道就是规律，规律如来，容不得你思议，按规律办事的人就是神。",
        source: "第十八集",
        scene: "丁元英向肖亚文解释天道"
    },
    {
        id: 12,
        category: "business",
        categoryLabel: "商道",
        text: "杀富富不去，救贫贫不除。救主的文化唯救主可说，强盗逻辑无施主可言。",
        source: "第十六集",
        scene: "丁元英谈扶贫"
    },
    {
        id: 13,
        category: "business",
        categoryLabel: "商道",
        text: "商场不忌讳叫圣坛，不忌讳说是地狱，因为那就是一个修罗场。",
        source: "第十集",
        scene: "丁元英谈商界"
    },
    {
        id: 14,
        category: "business",
        categoryLabel: "商道",
        text: "生存法则很简单，就是'忍人所不忍，能人所不能'。忍是一条线，能是一条线，两者的间距就是生存机会。",
        source: "第十三集",
        scene: "丁元英传授商业智慧"
    },
    {
        id: 15,
        category: "business",
        categoryLabel: "商道",
        text: "没有退路，才是出路。",
        source: "第十六集",
        scene: "格律诗公司困境时"
    },
    {
        id: 16,
        category: "business",
        categoryLabel: "商道",
        text: "所谓得救，就是由市场规律来决定。市场竞争的一般规律就是'能人所不能'。",
        source: "第十四集",
        scene: "丁元英论市场竞争"
    },
    {
        id: 17,
        category: "business",
        categoryLabel: "商道",
        text: "做生意就是做人，人做好了，生意自然就来了。",
        source: "第九集",
        scene: "丁元英谈经商之道"
    },
    {
        id: 18,
        category: "business",
        categoryLabel: "商道",
        text: "真正的高手，不是赢在起点，而是赢在转折点。",
        source: "第十一集",
        scene: "丁元英论商业智慧"
    },
    {
        id: 19,
        category: "business",
        categoryLabel: "商道",
        text: "市场不是等来的，是创造出来的。能创造市场的人，才是真正的企业家。",
        source: "第十三集",
        scene: "丁元英谈市场"
    },
    {
        id: 20,
        category: "business",
        categoryLabel: "商道",
        text: "商业的本质是交换，交换的本质是价值。没有价值，一切免谈。",
        source: "第十集",
        scene: "丁元英论商业本质"
    },
    {
        id: 21,
        category: "business",
        categoryLabel: "商道",
        text: "能人所不能，忍人所不忍，这就是你的生存空间。",
        source: "第十三集",
        scene: "丁元英谈生存空间"
    },
    {
        id: 22,
        category: "business",
        categoryLabel: "商道",
        text: "生意场上没有永远的敌人，也没有永远的朋友，只有永远的利益。",
        source: "第十六集",
        scene: "丁元英论商战"
    },
    {
        id: 23,
        category: "business",
        categoryLabel: "商道",
        text: "做企业如做人，根基要正，路才能走远。",
        source: "第九集",
        scene: "丁元英谈企业经营"
    },

    // ═══════════════ 哲思 ═══════════════
    {
        id: 24,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "你的生存状态不是病态，用佛教的话说是自在。自在就是天堂。",
        source: "第五集",
        scene: "丁元英评价芮小丹的生活"
    },
    {
        id: 25,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "天下之道论到极致，百姓的柴米油盐；人间冷暖论到极致，男人和女人的一个情字。",
        source: "第二十集",
        scene: "丁元英谈天道"
    },
    {
        id: 26,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "所谓神话，不过是常人思维所不能理解的平常事。",
        source: "第十八集",
        scene: "丁元英解释神话"
    },
    {
        id: 27,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "觉悟天道，是名开天眼。你缺的不是这双眼睛，你缺的是你自己。",
        source: "第十二集",
        scene: "丁元英谈觉悟"
    },
    {
        id: 28,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "一切有为法，如梦幻泡影，如露亦如电，应作如是观。",
        source: "第二十集",
        scene: "丁元英引用金刚经"
    },
    {
        id: 29,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "人要想进步，要想活得明白，就得知道什么是自己，什么是别人，什么是社会。",
        source: "第八集",
        scene: "丁元英谈自我认知"
    },
    {
        id: 30,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "道可道，非常道。名可名，非常名。",
        source: "第十五集",
        scene: "丁元英谈老子"
    },
    {
        id: 31,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "世间万物皆有其规律，顺之者昌，逆之者亡。",
        source: "第十七集",
        scene: "丁元英论规律"
    },
    {
        id: 32,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "知人者智，自知者明。胜人者有力，自胜者强。",
        source: "第十六集",
        scene: "丁元英引用道德经"
    },
    {
        id: 33,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "人不能两次踏入同一条河流，因为河在变，人也在变。",
        source: "第十九集",
        scene: "丁元英谈变化"
    },
    {
        id: 34,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "大直若屈，大巧若拙，大辩若讷。",
        source: "第十七集",
        scene: "丁元英谈智慧"
    },
    {
        id: 35,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "上善若水，水善利万物而不争。",
        source: "第十五集",
        scene: "丁元英引用道德经"
    },
    {
        id: 36,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "天地不仁，以万物为刍狗。",
        source: "第十八集",
        scene: "丁元英谈天地"
    },
    {
        id: 37,
        category: "philosophy",
        categoryLabel: "哲思",
        text: "祸兮福之所倚，福兮祸之所伏。",
        source: "第十六集",
        scene: "丁元英谈祸福"
    },

    // ═══════════════ 情缘 ═══════════════
    {
        id: 38,
        category: "love",
        categoryLabel: "情缘",
        text: "我不能想你，我一想你，就不是在做我该做的事了。",
        source: "第七集",
        scene: "丁元英对芮小丹表白"
    },
    {
        id: 39,
        category: "love",
        categoryLabel: "情缘",
        text: "你是一块玉，但我不是匠人，我不过是一个略懂佛道的混子而已。",
        source: "第九集",
        scene: "丁元英婉拒芮小丹"
    },
    {
        id: 40,
        category: "love",
        categoryLabel: "情缘",
        text: "认识这个人就是开了一扇窗户，就能看到不一样的东西，听到不一样的声音，能让你思考、觉悟。",
        source: "第四集",
        scene: "肖亚文评价丁元英"
    },
    {
        id: 41,
        category: "love",
        categoryLabel: "情缘",
        text: "男女之情，最难的是相守，最苦的是相思，最痛的是分离。",
        source: "第十五集",
        scene: "丁元英谈爱情"
    },
    {
        id: 42,
        category: "love",
        categoryLabel: "情缘",
        text: "爱和驾驭没有逻辑关系，有人格平等才能谈爱。",
        source: "第九集",
        scene: "丁元英论爱情"
    },
    {
        id: 43,
        category: "love",
        categoryLabel: "情缘",
        text: "真正的爱情，不是占有，而是成全。成全对方成为更好的自己。",
        source: "第十三集",
        scene: "丁元英谈真爱"
    },
    {
        id: 44,
        category: "love",
        categoryLabel: "情缘",
        text: "女人是形式逻辑的典范，是辩证逻辑的障碍。",
        source: "第六集",
        scene: "丁元英谈女人"
    },
    {
        id: 45,
        category: "love",
        categoryLabel: "情缘",
        text: "情感这东西，是不能计算的。一计算，就变了味。",
        source: "第十一集",
        scene: "丁元英谈感情"
    },
    {
        id: 46,
        category: "love",
        categoryLabel: "情缘",
        text: "最深的爱，往往藏在最平淡的日常里。",
        source: "第十四集",
        scene: "丁元英谈爱的本质"
    },
    {
        id: 47,
        category: "love",
        categoryLabel: "情缘",
        text: "当生则生，当死则死，来去自如。丫头，不简单哪。",
        source: "第二十集",
        scene: "丁元英评价芮小丹"
    },
    {
        id: 48,
        category: "love",
        categoryLabel: "情缘",
        text: "如果我的能力只能让我穷困潦倒，那穷困潦倒就是我的价值。",
        source: "第五集",
        scene: "芮小丹谈自我价值"
    },

    // ═══════════════ 人生 ═══════════════
    {
        id: 49,
        category: "life",
        categoryLabel: "人生",
        text: "人活着就为了一口气，这口气比什么都重要。",
        source: "第三集",
        scene: "丁元英谈人生意义"
    },
    {
        id: 50,
        category: "life",
        categoryLabel: "人生",
        text: "人这一辈子，最难的就是认识自己。能认识自己的人，就是明白人。",
        source: "第六集",
        scene: "丁元英谈自知"
    },
    {
        id: 51,
        category: "life",
        categoryLabel: "人生",
        text: "做人，最重要的是不能太把自己当回事，也不能太不把自己当回事。",
        source: "第十集",
        scene: "丁元英谈做人"
    },
    {
        id: 52,
        category: "life",
        categoryLabel: "人生",
        text: "想干成点事就记住两句话：别把别人太当人，别把自己太当人。",
        source: "第十三集",
        scene: "丁元英传授处世之道"
    },
    {
        id: 53,
        category: "life",
        categoryLabel: "人生",
        text: "人生就是一场修行，修的就是一颗心。",
        source: "第十七集",
        scene: "丁元英谈修行"
    },
    {
        id: 54,
        category: "life",
        categoryLabel: "人生",
        text: "人要学会藏两样东西：一是心事，二是本事。心事要藏在心里，本事要藏在身上。",
        source: "第八集",
        scene: "丁元英谈藏锋"
    },
    {
        id: 55,
        category: "life",
        categoryLabel: "人生",
        text: "人生在世，无非是让别人笑笑，偶尔也笑笑别人。",
        source: "第十一集",
        scene: "丁元英谈人生"
    },
    {
        id: 56,
        category: "life",
        categoryLabel: "人生",
        text: "人不能活得太明白，也不能活得太糊涂，关键是要分得清什么是什么。",
        source: "第六集",
        scene: "丁元英谈处世"
    },
    {
        id: 57,
        category: "life",
        categoryLabel: "人生",
        text: "人这辈子，能做好一件事就不容易了。",
        source: "第十四集",
        scene: "丁元英谈专注"
    },
    {
        id: 58,
        category: "life",
        categoryLabel: "人生",
        text: "晨不起，晚不睡，百病生。人得顺着规律活，不能拧着来。",
        source: "第六集",
        scene: "丁元英谈养生"
    },
    {
        id: 59,
        category: "life",
        categoryLabel: "人生",
        text: "人往高处走，水往低处流。但高处不胜寒，低处有人暖。",
        source: "第九集",
        scene: "丁元英谈人生选择"
    },
    {
        id: 60,
        category: "life",
        categoryLabel: "人生",
        text: "吃亏是福，但不能总吃亏。偶尔吃一次叫智慧，总吃亏叫傻。",
        source: "第七集",
        scene: "丁元英谈吃亏"
    },
    {
        id: 61,
        category: "life",
        categoryLabel: "人生",
        text: "人善被人欺，马善被人骑。但人不善，天不佑。",
        source: "第十二集",
        scene: "丁元英谈善恶"
    },
    {
        id: 62,
        category: "life",
        categoryLabel: "人生",
        text: "不怕慢，就怕站。站一站，二里半。",
        source: "第四集",
        scene: "丁元英谈坚持"
    },
    {
        id: 63,
        category: "life",
        categoryLabel: "人生",
        text: "路遥知马力，日久见人心。但人心隔肚皮，做事要留心。",
        source: "第十集",
        scene: "丁元英谈识人"
    },
    {
        id: 64,
        category: "life",
        categoryLabel: "人生",
        text: "在家靠父母，出门靠朋友。但最可靠的，还是自己。",
        source: "第十五集",
        scene: "丁元英谈自立"
    },
    {
        id: 65,
        category: "life",
        categoryLabel: "人生",
        text: "命里有时终须有，命里无时莫强求。但不试一试，怎么知道有没有？",
        source: "第十六集",
        scene: "丁元英谈命运"
    },
    {
        id: 66,
        category: "life",
        categoryLabel: "人生",
        text: "人生没有彩排，每一天都是现场直播。",
        source: "第三集",
        scene: "丁元英谈人生"
    },
    {
        id: 67,
        category: "life",
        categoryLabel: "人生",
        text: "三个臭皮匠，顶个诸葛亮。但三个糊涂虫，顶不了一个明白人。",
        source: "第八集",
        scene: "丁元英谈智慧"
    },
    {
        id: 68,
        category: "life",
        categoryLabel: "人生",
        text: "画虎画皮难画骨，知人知面不知心。",
        source: "第十一集",
        scene: "丁元英谈识人"
    },
    {
        id: 69,
        category: "life",
        categoryLabel: "人生",
        text: "不听老人言，吃亏在眼前。但老人言也不全对，得自己判断。",
        source: "第五集",
        scene: "丁元英谈经验"
    },
    {
        id: 70,
        category: "life",
        categoryLabel: "人生",
        text: "好事不出门，坏事传千里。所以做人要行得正，坐得端。",
        source: "第十三集",
        scene: "丁元英谈品行"
    },
    {
        id: 71,
        category: "life",
        categoryLabel: "人生",
        text: "人无远虑，必有近忧。但虑得太远，当下就过不好了。",
        source: "第十四集",
        scene: "丁元英谈远虑近忧"
    },
    {
        id: 72,
        category: "life",
        categoryLabel: "人生",
        text: "人心都是肉长的，但有的肉长歪了。",
        source: "第七集",
        scene: "丁元英谈人心"
    },
    {
        id: 73,
        category: "life",
        categoryLabel: "人生",
        text: "做人要厚道，但不能太厚道。太厚道了，别人就当你是傻子。",
        source: "第九集",
        scene: "丁元英谈厚道"
    },
    {
        id: 74,
        category: "life",
        categoryLabel: "人生",
        text: "人活一张脸，树活一张皮。但脸皮太薄，活不下去。",
        source: "第十集",
        scene: "丁元英谈面子"
    },
    {
        id: 75,
        category: "life",
        categoryLabel: "人生",
        text: "有志者事竟成，但志向得切合实际。空中楼阁，成不了事。",
        source: "第十二集",
        scene: "丁元英谈志向"
    },
    {
        id: 76,
        category: "life",
        categoryLabel: "人生",
        text: "吃得苦中苦，方为人上人。但光吃苦不够，还得动脑子。",
        source: "第十三集",
        scene: "丁元英谈吃苦"
    },
    {
        id: 77,
        category: "life",
        categoryLabel: "人生",
        text: "人穷志短，马瘦毛长。但志不能短，志短就真的完了。",
        source: "第六集",
        scene: "丁元英谈志气"
    },
    {
        id: 78,
        category: "life",
        categoryLabel: "人生",
        text: "静坐常思己过，闲谈莫论人非。",
        source: "第十五集",
        scene: "丁元英谈修身"
    },
    {
        id: 79,
        category: "life",
        categoryLabel: "人生",
        text: "忍一时风平浪静，退一步海阔天空。但一味忍让，只会得寸进尺。",
        source: "第十六集",
        scene: "丁元英谈忍让"
    },
    {
        id: 80,
        category: "life",
        categoryLabel: "人生",
        text: "机会是留给有准备的人的，但光准备不够，还得敢上。",
        source: "第十一集",
        scene: "丁元英谈机会"
    },
    {
        id: 81,
        category: "life",
        categoryLabel: "人生",
        text: "聪明反被聪明误，人还是糊涂点好。但该明白的时候，必须明白。",
        source: "第八集",
        scene: "丁元英谈聪明"
    },
    {
        id: 82,
        category: "life",
        categoryLabel: "人生",
        text: "求人不如求己，求己不如尽力。",
        source: "第十四集",
        scene: "丁元英谈自强"
    },
    {
        id: 83,
        category: "life",
        categoryLabel: "人生",
        text: "近朱者赤，近墨者黑。但自己不正，谁近都没用。",
        source: "第十七集",
        scene: "丁元英谈环境"
    },
    {
        id: 84,
        category: "life",
        categoryLabel: "人生",
        text: "量小非君子，无毒不丈夫。但量太小，成不了大事。",
        source: "第十八集",
        scene: "丁元英谈度量"
    },
    {
        id: 85,
        category: "life",
        categoryLabel: "人生",
        text: "谋事在人，成事在天。但不谋事，天也帮不了你。",
        source: "第十九集",
        scene: "丁元英谈谋事"
    },
    {
        id: 86,
        category: "life",
        categoryLabel: "人生",
        text: "人情冷暖，世态炎凉。看开了，就不觉得凉了。",
        source: "第二十集",
        scene: "丁元英谈世态"
    },
    {
        id: 87,
        category: "life",
        categoryLabel: "人生",
        text: "山高皇帝远，但良心不能远。良心远了，人就完了。",
        source: "第十二集",
        scene: "丁元英谈良心"
    },
    {
        id: 88,
        category: "life",
        categoryLabel: "人生",
        text: "人比人得死，货比货得扔。但不比不知道，一比吓一跳。",
        source: "第十五集",
        scene: "丁元英谈比较"
    },
    {
        id: 89,
        category: "life",
        categoryLabel: "人生",
        text: "说一千道一万，不如脚踏实地干。",
        source: "第十三集",
        scene: "丁元英谈实干"
    },
    {
        id: 90,
        category: "life",
        categoryLabel: "人生",
        text: "天大的事，由地大的人去扛。扛住了，事就小了。",
        source: "第十六集",
        scene: "丁元英谈担当"
    },
    {
        id: 91,
        category: "life",
        categoryLabel: "人生",
        text: "人活一世，草木一秋。但草木还有春风吹又生的时候。",
        source: "第十八集",
        scene: "丁元英谈生命"
    },
    {
        id: 92,
        category: "life",
        categoryLabel: "人生",
        text: "世上没有后悔药，但有预防针。事后诸葛，不如事前诸葛亮。",
        source: "第十九集",
        scene: "丁元英谈后悔"
    },
    {
        id: 93,
        category: "life",
        categoryLabel: "人生",
        text: "人在做，天在看。做了亏心事，早晚得还。",
        source: "第二十集",
        scene: "丁元英谈因果"
    },
    {
        id: 94,
        category: "life",
        categoryLabel: "人生",
        text: "有理走遍天下，无理寸步难行。但有理也得让人三分。",
        source: "第十四集",
        scene: "丁元英谈道理"
    },
    {
        id: 95,
        category: "life",
        categoryLabel: "人生",
        text: "打铁还需自身硬。自己不硬，谁也打不铁。",
        source: "第十一集",
        scene: "丁元英谈自身"
    },
    {
        id: 96,
        category: "life",
        categoryLabel: "人生",
        text: "船到桥头自然直，但桥头要是没路，还得自己修。",
        source: "第十七集",
        scene: "丁元英谈出路"
    },
    {
        id: 97,
        category: "life",
        categoryLabel: "人生",
        text: "知足常乐，但不知足才能常进步。",
        source: "第十二集",
        scene: "丁元英谈知足"
    },
    {
        id: 98,
        category: "life",
        categoryLabel: "人生",
        text: "人善人欺天不欺，人恶人怕天不怕。",
        source: "第十五集",
        scene: "丁元英谈善恶"
    },
    {
        id: 99,
        category: "life",
        categoryLabel: "人生",
        text: "不怕贼偷，就怕贼惦记。人也一样，不怕人恨，就怕人算计。",
        source: "第十六集",
        scene: "丁元英谈算计"
    },
    {
        id: 100,
        category: "life",
        categoryLabel: "人生",
        text: "人到无求品自高，但无求不是不求，是求到了不贪。",
        source: "第十八集",
        scene: "丁元英谈无求"
    },
    {
        id: 101,
        category: "life",
        categoryLabel: "人生",
        text: "留得青山在，不怕没柴烧。但青山要是没了，就得找水喝。",
        source: "第十九集",
        scene: "丁元英谈青山"
    },
    {
        id: 102,
        category: "life",
        categoryLabel: "人生",
        text: "千里之行，始于足下。但方向错了，走得再远也是白搭。",
        source: "第二十集",
        scene: "丁元英谈方向"
    }
];

// 角色数据
const charactersData = [
    {
        name: "丁元英",
        role: "男主角",
        description: "一个鬼才，私募基金操盘手，后隐居古城。对文化属性有深刻洞察，思维方式异于常人。",
        quotes: ["强势文化就是遵循事物规律的文化", "神就是道，道就是规律"]
    },
    {
        name: "芮小丹",
        role: "女主角",
        description: "古城女刑警，丁元英的爱人。勇敢、独立、有追求，最终为理想牺牲。",
        quotes: ["当生则生，当死则死", "如果我的能力只能让我穷困潦倒，那穷困潦倒就是我的价值"]
    },
    {
        name: "肖亚文",
        role: "丁元英前助理",
        description: "聪明、有眼光，懂得把握机会。从打工妹成长为格律诗掌门人。",
        quotes: ["认识这个人就是开了一扇窗户"]
    },
    {
        name: "欧阳雪",
        role: "芮小丹好友",
        description: "维纳斯酒店老板，重情重义，在关键时刻支持芮小丹。",
        quotes: ["我只知道你是我最好的朋友"]
    },
    {
        name: "叶晓明",
        role: "音响店老板",
        description: "精明但目光短浅，在格律诗关键时刻选择退出。",
        quotes: ["生意场上没有永远的朋友"]
    },
    {
        name: "刘冰",
        role: "格律诗股东",
        description: "贪心不足，最终因贪婪付出代价。",
        quotes: ["我刘冰也是有身份的人了"]
    },
    {
        name: "冯世杰",
        role: "王庙村农民",
        description: "朴实善良，带领村民参与格律诗项目。",
        quotes: ["咱农民也能干大事"]
    },
    {
        name: "智玄大师",
        role: "五台山高僧",
        description: "得道高僧，与丁元英论道，点化天道真谛。",
        quotes: ["施主所言，已非佛门所言"]
    }
];

// 经典场景数据
const scenesData = [
    {
        title: "五台山论道",
        episode: "第十八集",
        description: "丁元英与智玄大师在五台山讨论佛法与商道，道出'神即道，道即规律'的天道思想。这是全剧的思想高潮。",
        quotes: ["神就是道，道就是规律", "所谓神话，不过是常人思维所不能理解的平常事"]
    },
    {
        title: "杀富济贫",
        episode: "第十六集",
        description: "丁元英策划格律诗与乐圣的商战，用市场规律实现扶贫。展现了商业智慧的巅峰。",
        quotes: ["杀富富不去，救贫贫不除", "没有退路，才是出路"]
    },
    {
        title: "芮小丹之死",
        episode: "第二十集",
        description: "芮小丹在执行任务时牺牲，丁元英悲痛万分。'当生则生，当死则死'成为经典。",
        quotes: ["当生则生，当死则死，来去自如"]
    },
    {
        title: "王庙村扶贫",
        episode: "第十三集",
        description: "丁元英帮助王庙村村民通过生产音箱脱贫，展现了'忍人所不忍，能人所不能'的生存法则。",
        quotes: ["忍人所不忍，能人所不能", "生存法则很简单"]
    },
    {
        title: "古城初遇",
        episode: "第四集",
        description: "芮小丹奉命监视丁元英，两人在古城初次相遇。肖亚文说'认识这个人就是开了一扇窗户'。",
        quotes: ["认识这个人就是开了一扇窗户", "就能看到不一样的东西"]
    },
    {
        title: "深夜论道",
        episode: "第十二集",
        description: "丁元英与芮小丹深夜讨论文化属性，阐述了全剧的核心思想。",
        quotes: ["透视社会依次有三个层面", "文化属性是透视一个人最本质的东西"]
    },
    {
        title: "格律诗危机",
        episode: "第十六集",
        description: "格律诗面临乐圣起诉，丁元英运筹帷幄，化危为机。",
        quotes: ["商场不忌讳叫圣坛", "做生意就是做人"]
    }
];
