(function(globalScope) {
  'use strict';

  var MTR_DATA = {"st":[["AWE","博覽館",22.321745,113.941227,["AEL"]],["AIR","機場",22.315914,113.936481,["AEL"]],["TSY","青衣",22.358398,114.107274,["AEL","TCL"]],["KOW","九龍",22.304258,114.161435,["AEL","TCL"]],["HOK","香港",22.28467,114.158216,["AEL","TCL"]],["SUN","欣澳",22.33211,114.029034,["DRL","TCL"]],["DIS","迪士尼",22.31549,114.044842,["DRL"]],["LOW","羅湖",22.527637,114.113221,["EAL"]],["SHS","上水",22.501617,114.127519,["EAL"]],["FAN","粉嶺",22.492103,114.13866,["EAL"]],["TWO","太和",22.451074,114.161172,["EAL"]],["TAP","大埔墟",22.444582,114.170382,["EAL"]],["UNI","大學",22.41366,114.210029,["EAL"]],["FOT","火炭",22.395826,114.198489,["EAL"]],["SHT","沙田",22.382128,114.186903,["EAL"]],["TAW","大圍",22.372764,114.178679,["EAL","TML"]],["KOT","九龍塘",22.337121,114.175767,["EAL","KTL"]],["MKK","旺角東",22.322022,114.172585,["EAL"]],["HUH","紅磡",22.302995,114.182174,["EAL","TML"]],["EXC","會展",22.281656,114.175304,["EAL"]],["ADM","金鐘",22.279424,114.16434,["EAL","ISL","TWL","SIL"]],["LMC","落馬洲",22.514462,114.065681,["EAL"]],["CHW","柴灣",22.264587,114.237096,["ISL"]],["HFC","杏花邨",22.276642,114.239701,["ISL"]],["SKW","筲箕灣",22.279237,114.228942,["ISL"]],["SWH","西灣河",22.282183,114.221811,["ISL"]],["TAK","太古",22.284659,114.216475,["ISL"]],["QUB","鰂魚涌",22.288571,114.208693,["ISL","TKL"]],["NOP","北角",22.291182,114.200378,["ISL","TKL"]],["FOH","炮台山",22.287913,114.193585,["ISL"]],["TIH","天后",22.282242,114.191838,["ISL"]],["CAB","銅鑼灣",22.280193,114.184231,["ISL"]],["WAC","灣仔",22.277556,114.172626,["ISL"]],["CEN","中環",22.282151,114.157673,["ISL","TWL"]],["SHW","上環",22.286602,114.152006,["ISL"]],["SYP","西營盤",22.285516,114.142691,["ISL"]],["HKU","香港大學",22.284051,114.13555,["ISL"]],["KET","堅尼地城",22.281214,114.12839,["ISL"]],["TIK","調景嶺",22.304261,114.252629,["KTL","TKL"]],["YAT","油塘",22.298009,114.236993,["KTL","TKL"]],["LAT","藍田",22.306833,114.232726,["KTL"]],["KWT","觀塘",22.312091,114.226488,["KTL"]],["NTK","牛頭角",22.315506,114.218967,["KTL"]],["KOB","九龍灣",22.323463,114.21399,["KTL"]],["CHH","彩虹",22.334969,114.209033,["KTL"]],["DIH","鑽石山",22.340036,114.201637,["KTL","TML"]],["WTS","黃大仙",22.341681,114.193862,["KTL"]],["LOF","樂富",22.338015,114.187018,["KTL"]],["SKM","石硤尾",22.331792,114.168808,["KTL"]],["PRE","太子",22.324414,114.168275,["KTL","TWL"]],["MOK","旺角",22.319303,114.169343,["KTL","TWL"]],["YMT","油麻地",22.312838,114.170654,["KTL","TWL"]],["HOM","何文田",22.309388,114.182581,["KTL","TML"]],["WHA","黃埔",22.30481,114.189821,["KTL"]],["WKS","烏溪沙",22.429155,114.243835,["TML"]],["MOS","馬鞍山",22.424915,114.231964,["TML"]],["HEO","恆安",22.417864,114.225862,["TML"]],["TSH","大水坑",22.408194,114.222586,["TML"]],["SHM","石門",22.387878,114.208509,["TML"]],["CIO","第一城",22.382966,114.203614,["TML"]],["STW","沙田圍",22.376917,114.194797,["TML"]],["CKT","車公廟",22.374768,114.185874,["TML"]],["HIK","顯徑",22.363724,114.170728,["TML"]],["KAT","啟德",22.330419,114.199335,["TML"]],["SUW","宋皇臺",22.325625,114.190599,["TML"]],["TKW","土瓜灣",22.317913,114.187609,["TML"]],["ETS","尖東",22.29531,114.174643,["TML"]],["AUS","柯士甸",22.304918,114.166307,["TML"]],["NAC","南昌",22.326887,114.153492,["TML","TCL"]],["MEF","美孚",22.337936,114.136377,["TML","TWL"]],["TWW","荃灣西",22.368386,114.109648,["TML"]],["KSR","錦上路",22.43513,114.063172,["TML"]],["YUL","元朗",22.446069,114.035156,["TML"]],["LOP","朗屏",22.447623,114.02544,["TML"]],["TIS","天水圍",22.447881,114.004466,["TML"]],["SIH","兆康",22.411522,113.978795,["TML"]],["TUM","屯門",22.395107,113.973186,["TML"]],["TUC","東涌",22.289173,113.941273,["TCL"]],["LAK","茘景",22.348345,114.12618,["TCL","TWL"]],["OLY","奧運",22.317794,114.160239,["TCL"]],["POA","寶琳",22.322564,114.257861,["TKL"]],["HAH","坑口",22.315742,114.264301,["TKL"]],["TKO","將軍澳",22.307446,114.259997,["TKL"]],["LHP","康城",22.295593,114.268714,["TKL"]],["TSW","荃灣",22.373519,114.118073,["TWL"]],["TWH","大窩口",22.370758,114.124997,["TWL"]],["KWH","葵興",22.363076,114.131213,["TWL"]],["KWF","葵芳",22.356798,114.127779,["TWL"]],["LCK","茘枝角",22.337253,114.147947,["TWL"]],["CSW","長沙灣",22.335548,114.156043,["TWL"]],["SSP","深水埗",22.330889,114.162111,["TWL"]],["JOR","佐敦",22.30481,114.171644,["TWL"]],["TST","尖沙咀",22.297703,114.172169,["TWL"]],["OCP","海洋公園",22.248703,114.174316,["SIL"]],["WCH","黃竹坑",22.24798,114.167981,["SIL"]],["LET","利東",22.241847,114.155992,["SIL"]],["SOH","海怡半島",22.242848,114.148833,["SIL"]]],"seg":[["AEL","AWE","AIR",4],["AEL","AIR","TSY",14],["AEL","TSY","KOW",8],["AEL","KOW","HOK",2],["AEL","HOK","KOW",2],["AEL","KOW","TSY",8],["AEL","TSY","AIR",14],["AEL","AIR","AWE",4],["DRL","SUN","DIS",7],["DRL","DIS","SUN",7],["EAL","LOW","SHS",6],["EAL","SHS","FAN",3],["EAL","FAN","TWO",4],["EAL","TWO","TAP",2],["EAL","TAP","UNI",6],["EAL","UNI","FOT",3],["EAL","FOT","SHT",3],["EAL","SHT","TAW",2],["EAL","TAW","KOT",4],["EAL","KOT","MKK",3],["EAL","MKK","HUH",3],["EAL","HUH","EXC",4],["EAL","EXC","ADM",2],["EAL","LMC","SHS",12],["EAL","SHS","LMC",11],["EAL","ADM","EXC",3],["EAL","EXC","HUH",4],["EAL","HUH","MKK",3],["EAL","MKK","KOT",3],["EAL","KOT","TAW",4],["EAL","TAW","SHT",3],["EAL","SHT","FOT",2],["EAL","FOT","UNI",3],["EAL","UNI","TAP",6],["EAL","TAP","TWO",2],["EAL","TWO","FAN",5],["EAL","FAN","SHS",2],["EAL","SHS","LOW",5],["ISL","CHW","HFC",3],["ISL","HFC","SKW",2],["ISL","SKW","SWH",2],["ISL","SWH","TAK",2],["ISL","TAK","QUB",2],["ISL","QUB","NOP",2],["ISL","NOP","FOH",2],["ISL","FOH","TIH",1],["ISL","TIH","CAB",2],["ISL","CAB","WAC",3],["ISL","WAC","ADM",2],["ISL","ADM","CEN",2],["ISL","CEN","SHW",1],["ISL","SHW","SYP",2],["ISL","SYP","HKU",2],["ISL","HKU","KET",1],["ISL","KET","HKU",2],["ISL","HKU","SYP",2],["ISL","SYP","SHW",2],["ISL","SHW","CEN",2],["ISL","CEN","ADM",2],["ISL","ADM","WAC",1],["ISL","WAC","CAB",3],["ISL","CAB","TIH",2],["ISL","TIH","FOH",1],["ISL","FOH","NOP",2],["ISL","NOP","QUB",2],["ISL","QUB","TAK",2],["ISL","TAK","SWH",2],["ISL","SWH","SKW",2],["ISL","SKW","HFC",2],["ISL","HFC","CHW",2],["KTL","TIK","YAT",4],["KTL","YAT","LAT",2],["KTL","LAT","KWT",2],["KTL","KWT","NTK",2],["KTL","NTK","KOB",2],["KTL","KOB","CHH",3],["KTL","CHH","DIH",2],["KTL","DIH","WTS",1],["KTL","WTS","LOF",2],["KTL","LOF","KOT",3],["KTL","KOT","SKM",2],["KTL","SKM","PRE",2],["KTL","PRE","MOK",1],["KTL","MOK","YMT",2],["KTL","YMT","HOM",3],["KTL","HOM","WHA",2],["KTL","WHA","HOM",4],["KTL","HOM","YMT",2],["KTL","YMT","MOK",2],["KTL","MOK","PRE",2],["KTL","PRE","SKM",2],["KTL","SKM","KOT",2],["KTL","KOT","LOF",2],["KTL","LOF","WTS",2],["KTL","WTS","DIH",2],["KTL","DIH","CHH",2],["KTL","CHH","KOB",2],["KTL","KOB","NTK",2],["KTL","NTK","KWT",2],["KTL","KWT","LAT",2],["KTL","LAT","YAT",2],["KTL","YAT","TIK",3],["TML","WKS","MOS",4],["TML","MOS","HEO",2],["TML","HEO","TSH",2],["TML","TSH","SHM",3],["TML","SHM","CIO",2],["TML","CIO","STW",2],["TML","STW","CKT",2],["TML","CKT","TAW",2],["TML","TAW","HIK",3],["TML","HIK","DIH",4],["TML","DIH","KAT",3],["TML","KAT","SUW",1],["TML","SUW","TKW",3],["TML","TKW","HOM",2],["TML","HOM","HUH",2],["TML","HUH","ETS",3],["TML","ETS","AUS",2],["TML","AUS","NAC",3],["TML","NAC","MEF",3],["TML","MEF","TWW",5],["TML","TWW","KSR",6],["TML","KSR","YUL",3],["TML","YUL","LOP",2],["TML","LOP","TIS",3],["TML","TIS","SIH",4],["TML","SIH","TUM",3],["TML","TUM","SIH",4],["TML","SIH","TIS",4],["TML","TIS","LOP",3],["TML","LOP","YUL",2],["TML","YUL","KSR",4],["TML","KSR","TWW",6],["TML","TWW","MEF",4],["TML","MEF","NAC",3],["TML","NAC","AUS",3],["TML","AUS","ETS",3],["TML","ETS","HUH",3],["TML","HUH","HOM",2],["TML","HOM","TKW",2],["TML","TKW","SUW",2],["TML","SUW","KAT",2],["TML","KAT","DIH",2],["TML","DIH","HIK",5],["TML","HIK","TAW",2],["TML","TAW","CKT",2],["TML","CKT","STW",2],["TML","STW","CIO",2],["TML","CIO","SHM",2],["TML","SHM","TSH",3],["TML","TSH","HEO",2],["TML","HEO","MOS",3],["TML","MOS","WKS",2],["TCL","TUC","SUN",12],["TCL","SUN","TSY",6],["TCL","TSY","LAK",3],["TCL","LAK","NAC",4],["TCL","NAC","OLY",2],["TCL","OLY","KOW",2],["TCL","KOW","HOK",3],["TCL","HOK","KOW",5],["TCL","KOW","OLY",2],["TCL","OLY","NAC",2],["TCL","NAC","LAK",4],["TCL","LAK","TSY",3],["TCL","TSY","SUN",8],["TCL","SUN","TUC",8],["TKL","POA","HAH",4],["TKL","HAH","TKO",2],["TKL","TKO","TIK",2],["TKL","TIK","YAT",3],["TKL","YAT","QUB",4],["TKL","QUB","NOP",2],["TKL","LHP","TKO",7],["TKL","TKO","LHP",6],["TKL","NOP","QUB",3],["TKL","QUB","YAT",4],["TKL","YAT","TIK",3],["TKL","TIK","TKO",2],["TKL","TKO","HAH",3],["TKL","HAH","POA",2],["TWL","TSW","TWH",3],["TWL","TWH","KWH",2],["TWL","KWH","KWF",2],["TWL","KWF","LAK",2],["TWL","LAK","MEF",3],["TWL","MEF","LCK",2],["TWL","LCK","CSW",2],["TWL","CSW","SSP",2],["TWL","SSP","PRE",2],["TWL","PRE","MOK",2],["TWL","MOK","YMT",1],["TWL","YMT","JOR",2],["TWL","JOR","TST",2],["TWL","TST","ADM",4],["TWL","ADM","CEN",1],["TWL","CEN","ADM",3],["TWL","ADM","TST",3],["TWL","TST","JOR",2],["TWL","JOR","YMT",2],["TWL","YMT","MOK",2],["TWL","MOK","PRE",2],["TWL","PRE","SSP",2],["TWL","SSP","CSW",2],["TWL","CSW","LCK",2],["TWL","LCK","MEF",2],["TWL","MEF","LAK",3],["TWL","LAK","KWF",2],["TWL","KWF","KWH",2],["TWL","KWH","TWH",2],["TWL","TWH","TSW",1],["SIL","ADM","OCP",6],["SIL","OCP","WCH",1],["SIL","WCH","LET",3],["SIL","LET","SOH",1],["SIL","SOH","LET",3],["SIL","LET","WCH",3],["SIL","WCH","OCP",1],["SIL","OCP","ADM",4]],"xf":[["ADM","TWL","ISL",1],["ADM","ISL","TWL",1],["ADM","TWL","EAL",3],["ADM","EAL","TWL",3],["ADM","TWL","SIL",4],["ADM","SIL","TWL",4],["ADM","ISL","EAL",3],["ADM","EAL","ISL",3],["ADM","ISL","SIL",4],["ADM","SIL","ISL",4],["ADM","EAL","SIL",2],["ADM","SIL","EAL",1],["CEN","TWL","ISL",3],["CEN","ISL","TWL",3],["LAK","TWL","TCL",2],["LAK","TCL","TWL",2],["LAK","TWL","TCL",1],["LAK","TWL","TCL",1],["NAC","TCL","TML",3],["NAC","TML","TCL",3],["MEF","TWL","TML",8],["MEF","TML","TWL",8],["MOK","TWL","KTL",1],["MOK","KTL","TWL",1],["MOK","TWL","KTL",1],["MOK","KTL","TWL",1],["KOT","KTL","EAL",4],["KOT","EAL","KTL",4],["KOT","KTL","EAL",4],["KOT","EAL","KTL",4],["DIH","KTL","TML",4],["DIH","TML","KTL",4],["HOM","KTL","TML",3],["HOM","TML","KTL",3],["TAW","EAL","TML",3],["TAW","TML","EAL",3],["HUH","EAL","TML",2],["HUH","TML","EAL",2],["NOP","ISL","TKL",2],["NOP","TKL","ISL",2],["QUB","ISL","TKL",4],["QUB","TKL","ISL",4],["YAT","KTL","TKL",1],["YAT","TKL","KTL",1],["TIK","KTL","TKL",1],["TIK","TKL","KTL",1],["TKO","TKL","TKL-LHP",1],["TKO","TKL-LHP","TKL",1],["TST↔ETS","TWL","TML",11],["ETS↔TST","TML","TWL",11],["CEN↔HOK","ISL","TCL",9],["HOK↔CEN","TCL","ISL",8],["TSY","AEL","TCL",5],["TSY","TCL","AEL",5],["SUN","TCL","DRL",1],["SUN","DRL","TCL",2]],"hw":{"ISL":5.0,"TWL":5.0,"KTL":5.0,"TKL":14.0,"SIL":7.5,"TCL":10.0,"DRL":10.0,"TML":7.0,"EAL":14.0,"AEL":10.0},"lineNames":{"ISL":"港島綫","TWL":"荃灣綫","KTL":"觀塘綫","TKL":"將軍澳綫","SIL":"南港島綫","EAL":"東鐵綫","TML":"屯馬綫","TCL":"東涌綫","AEL":"機場快綫","DRL":"迪士尼綫"}};

  var LINE_COLORS = {
    TWL: '#E2231A',
    KTL: '#00AB4E',
    ISL: '#0071CE',
    TML: '#9A3B26',
    TCL: '#F38B00',
    EAL: '#53B7E8',
    AEL: '#00888A',
    TKL: '#7D499D',
    SIL: '#BAC429',
    DRL: '#F173AC'
  };

  var LINE_ZH = {
    TWL: '荃湾线(红线)',
    KTL: '观塘线(绿线)',
    ISL: '港岛线(蓝线)',
    TML: '屯马线(棕线)',
    TCL: '东涌线(橙线)',
    EAL: '东铁线(浅蓝)',
    AEL: '机场快线',
    TKL: '将军澳线(紫线)',
    SIL: '南港岛线(黄绿)',
    DRL: '迪士尼线'
  };

  var EXIT_HINTS = {
    '旺角->d1-5': 'E1 出口',
    '旺角->d1-6': 'E2 出口',
    '油麻地->d1-7': 'A2 出口',
    '尖沙咀->d1-8': 'A1/C2 出口',
    '尖沙咀->d1-9': 'B2 出口',
    '紅磡->d1-11': 'B1 出口',
    '何文田->d1-11': 'B1 出口',
    '黃埔->d1-11': 'B 出口',
    '佐敦->d2-1': 'C2 出口',
    '中環->d2-2': 'G 出口',
    '中環->d2-3': 'D2 出口',
    '灣仔->d2-4': 'B2 出口',
    '銅鑼灣->d2-5a': 'D3 出口',
    '銅鑼灣->d2-5': 'F1 出口',
    '天后->d2-7': 'A2 出口',
    '深水埗->d3-2': 'C2 出口',
    '深水埗->d3-3': 'C2 出口',
    '深水埗->d3-4': 'B2 出口',
    '東涌->d3-5': 'C 出口'
  };

  var DAY_STOPS = {
    d1: [
      { id: 'd1-1', short: '① 人才公园', name: '深圳人才公园2期停车场 (71号车位)', lat: 22.50868, lng: 113.94145, mode: 'driving', gmap: '深圳人才公园二期停车场 科苑南路3329号' },
      { id: 'd1-2', short: '② 深圳湾口岸', name: '深圳湾口岸旅检大楼', lat: 22.50140, lng: 113.94580, mode: 'walking', gmap: '深圳湾口岸' },
      { id: 'd1-3', short: '③ 旺角朗豪坊', name: '旺角上海街525号 (环岛中港通下车)', lat: 22.31795, lng: 114.16845, mode: 'transit', gmap: '旺角上海街525號東海閣' },
      { id: 'd1-4', short: '④ 伦敦大酒楼', name: '伦敦大酒楼 (Day 1 午饭)', lat: 22.31719, lng: 114.17000, mode: 'walking', gmap: '倫敦大酒樓 旺角彌敦道612號' },
      { id: 'd1-5', short: '⑤ 星星旅馆', name: '星星旅馆 (旺角新兴大厦607号)', lat: 22.31662, lng: 114.16986, mode: 'walking', gmap: '香港旺角彌敦道607號新興大廈' },
      { id: 'd1-6', short: '⑥ 信和中心', name: '信和中心 & 星际城市', lat: 22.31611, lng: 114.17029, mode: 'walking', gmap: '信和中心 旺角彌敦道582號' },
      { id: 'd1-7', short: '⑦ 嘉多娜饼屋', name: '嘉多娜饼屋 (油麻地碧街54号)', lat: 22.31390, lng: 114.17099, mode: 'walking', gmap: '嘉多娜餅屋 油麻地碧街54號' },
      { id: 'd1-8', short: '⑧ Apple广东道', name: 'Apple 广东道 & 海港城马吉拉', lat: 22.29923, lng: 114.16877, mode: 'mtr', gmap: 'Apple Canton Road 100 Canton Road Tsim Sha Tsui' },
      { id: 'd1-8b', short: '⑨ TWIST大牌包', name: 'TWIST 新太阳广场 B02', lat: 22.29671, lng: 114.16958, mode: 'walking', gmap: 'TWIST The Sun Arcade 28 Canton Road Tsim Sha Tsui' },
      { id: 'd1-9', short: '⑩ 金英药房', name: '金英化妆药房 (厚福街13号)', lat: 22.29952, lng: 114.17400, mode: 'walking', gmap: '金英化妝藥房 尖沙咀厚福街13號' },
      { id: 'd1-10', short: '⑪ 天星码头', name: '尖沙咀天星码头 & 钟楼夜景', lat: 22.29354, lng: 114.16799, mode: 'walking', gmap: '尖沙咀天星碼頭 香港文化中心' },
      { id: 'd1-11', short: '⑫ 鸡煲皇', name: '鸡煲皇 (红磡芜湖街123号)', lat: 22.30756, lng: 114.18517, mode: 'mtr', gmap: '雞煲皇 香港紅磡蕪湖街123號' }
    ],
    d2: [
      { id: 'd2-0', short: '⓪ 星星旅馆', name: '星星旅馆 (旺角E1出发)', lat: 22.31662, lng: 114.16986, mode: 'walking', gmap: '香港旺角彌敦道607號新興大廈' },
      { id: 'd2-1', short: '① 义顺牛奶', name: '港澳义顺牛奶公司 (佐敦庇利金街63号)', lat: 22.30488, lng: 114.17100, mode: 'mtr', gmap: '港澳義順牛奶公司 佐敦庇利金街63號' },
      { id: 'd2-2', short: '② 中环置地/IFC', name: '中环置地广场 & IFC (马吉拉刻字)', lat: 22.28111, lng: 114.15789, mode: 'mtr', gmap: 'LANDMARK Central Hong Kong' },
      { id: 'd2-3', short: '③ 中环大馆', name: '大馆 Tai Kwun & 石板街/嘉咸街', lat: 22.28178, lng: 114.15439, mode: 'walking', gmap: '大館 Tai Kwun 10 Hollywood Road Central' },
      { id: 'd2-4', short: '④ Kin Kao泰餐', name: 'Kin Kao 食饭 (湾仔大王东街3号)', lat: 22.27567, lng: 114.17112, mode: 'mtr', gmap: 'Kin Kao 3 Tai Wong Street East Wan Chai' },
      { id: 'd2-5a', short: '⑤ 铜锣湾SOGO', name: '铜锣湾 SOGO (叮叮车波斯富街站下)', lat: 22.28025, lng: 114.18431, mode: 'mtr', gmap: 'SOGO Causeway Bay 555 Hennessy Road' },
      { id: 'd2-5', short: '⑥ BRAND OFF旗舰', name: 'BRAND OFF 中古旗舰 (启超道8号)', lat: 22.27935, lng: 114.18377, mode: 'walking', gmap: 'BRAND OFF 8 Kai Chiu Road Causeway Bay' },
      { id: 'd2-6', short: '⑦ 维园工展会', name: '第60届工展会 (维多利亚公园)', lat: 22.28610, lng: 114.19007, mode: 'walking', gmap: '維多利亞公園 銅鑼灣興發街1號' },
      { id: 'd2-7', short: '⑧ 华姐清汤腩', name: '华姐清汤腩 (天后电气道13号)', lat: 22.28365, lng: 114.19162, mode: 'walking', gmap: '華姐清湯腩 天后電氣道13號' }
    ],
    d3: [
      { id: 'd3-0', short: '⓪ 星星旅馆', name: '星星旅馆 (退房出发)', lat: 22.31662, lng: 114.16986, mode: 'walking', gmap: '香港旺角彌敦道607號新興大廈' },
      { id: 'd3-1', short: '① 旺角金鱼街', name: '旺角金鱼街 (通菜街北段)', lat: 22.32180, lng: 114.17016, mode: 'walking', gmap: '金魚街 旺角通菜街北段' },
      { id: 'd3-2', short: '② 合益泰小食', name: '合益泰小食 (深水埗桂林街121号)', lat: 22.33053, lng: 114.16118, mode: 'mtr', gmap: '合益泰小食 深水埗桂林街121號' },
      { id: 'd3-3', short: '③ 情迷相机', name: '情迷相机 (深水埗鸭寮街235A号)', lat: 22.33065, lng: 114.16114, mode: 'walking', gmap: '情迷相機 深水埗鴨寮街235A號' },
      { id: 'd3-4', short: '④ 福华相机', name: '福华相机 (深水埗福华街74号)', lat: 22.33090, lng: 114.16318, mode: 'walking', gmap: '福華相機 深水埗福華街74號' },
      { id: 'd3-5', short: '⑤ 东荟城名店仓', name: '东荟城名店仓 (东涌达东路20号)', lat: 22.29035, lng: 113.94005, mode: 'mtr', gmap: '東薈城名店倉 東涌達東路20號' },
      { id: 'd3-6', short: '⑥ 深圳湾口岸', name: '深圳湾口岸 (东荟城直通巴返程)', lat: 22.50140, lng: 113.94580, mode: 'transit', gmap: '深圳灣口岸' },
      { id: 'd3-7', short: '⑦ 人才公园取车', name: '深圳人才公园2期停车场 (71号车位)', lat: 22.50868, lng: 113.94145, mode: 'walking', gmap: '深圳人才公園二期停車場 科苑南路3329號' }
    ]
  };

  function haversineM(a, b) {
    var R = 6371000;
    var toRad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toRad;
    var dLng = (b.lng - a.lng) * toRad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toRad) * Math.cos(b.lat * toRad) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  // ===== 1. 97站全网港铁 Dijkstra 最短路引擎 =====
  var ST = MTR_DATA.st.map(function(row, idx) {
    return { idx: idx, code: row[0], name: row[1], lat: row[2], lng: row[3], lines: row[4] };
  });
  var ST_BY_CODE = {};
  for (var si = 0; si < ST.length; si++) ST_BY_CODE[ST[si].code] = ST[si];

  var NODES = [];
  var NODE_IDX = {};
  for (var i = 0; i < ST.length; i++) {
    for (var li = 0; li < ST[i].lines.length; li++) {
      var L = ST[i].lines[li];
      NODE_IDX[i + '|' + L] = NODES.length;
      NODES.push({ s: i, L: L });
    }
  }
  var ADJ = [];
  for (var ni = 0; ni < NODES.length; ni++) ADJ.push([]);

  var segSeen = {};
  for (var gi = 0; gi < MTR_DATA.seg.length; gi++) {
    var s0 = MTR_DATA.seg[gi];
    segSeen[s0[0] + '|' + s0[1] + '>' + s0[2]] = true;
  }
  for (var gj = 0; gj < MTR_DATA.seg.length; gj++) {
    var seg = MTR_DATA.seg[gj];
    var line = seg[0], fCode = seg[1], tCode = seg[2], mins = seg[3];
    var fSt = ST_BY_CODE[fCode], tSt = ST_BY_CODE[tCode];
    if (!fSt || !tSt) continue;
    var u = NODE_IDX[fSt.idx + '|' + line];
    var v = NODE_IDX[tSt.idx + '|' + line];
    if (u != null && v != null) {
      ADJ[u].push({ to: v, w: mins, kind: 'ride' });
      if (!segSeen[line + '|' + tCode + '>' + fCode]) {
        ADJ[v].push({ to: u, w: mins, kind: 'ride' });
      }
    }
  }

  function waitOf(L) {
    return ((MTR_DATA.hw && MTR_DATA.hw[L]) || 5) / 2;
  }

  var xfSeen = {};
  for (var xi = 0; xi < (MTR_DATA.xf || []).length; xi++) {
    var xf = MTR_DATA.xf[xi];
    var xSt = ST_BY_CODE[xf[0]];
    if (!xSt) continue;
    var aNode = NODE_IDX[xSt.idx + '|' + xf[1]];
    var bNode = NODE_IDX[xSt.idx + '|' + xf[2]];
    if (aNode != null && bNode != null) {
      ADJ[aNode].push({ to: bNode, w: xf[3] + waitOf(xf[2]), kind: 'xfer' });
      xfSeen[xf[0] + '|' + xf[1] + '|' + xf[2]] = true;
    }
  }
  for (var si2 = 0; si2 < ST.length; si2++) {
    var sObj = ST[si2];
    for (var a1 = 0; a1 < sObj.lines.length; a1++) {
      for (var a2 = 0; a2 < sObj.lines.length; a2++) {
        if (a1 === a2) continue;
        var l1 = sObj.lines[a1], l2 = sObj.lines[a2];
        if (!xfSeen[sObj.code + '|' + l1 + '|' + l2]) {
          ADJ[NODE_IDX[si2 + '|' + l1]].push({ to: NODE_IDX[si2 + '|' + l2], w: 4 + waitOf(l2), kind: 'xfer' });
        }
      }
    }
  }

  function nearStations(pt) {
    var list = [];
    for (var k = 0; k < ST.length; k++) {
      var walkMin = haversineM(pt, ST[k]) * 1.32 / 70;
      if (walkMin <= 22) {
        list.push({ idx: k, st: ST[k], walkMin: walkMin });
      }
    }
    list.sort(function(a, b) { return a.walkMin - b.walkMin; });
    return list.slice(0, 3);
  }

  function dijkstraFrom(startStIdx) {
    var nLen = NODES.length;
    var dist = new Array(nLen);
    var prev = new Array(nLen);
    var done = new Array(nLen);
    for (var i = 0; i < nLen; i++) {
      dist[i] = Infinity;
      prev[i] = -1;
      done[i] = false;
    }
    var startSt = ST[startStIdx];
    for (var li = 0; li < startSt.lines.length; li++) {
      var L = startSt.lines[li];
      dist[NODE_IDX[startStIdx + '|' + L]] = waitOf(L) + 2;
    }
    for (;;) {
      var u = -1, best = Infinity;
      for (var k = 0; k < nLen; k++) {
        if (!done[k] && dist[k] < best) {
          best = dist[k];
          u = k;
        }
      }
      if (u < 0) break;
      done[u] = true;
      var edges = ADJ[u];
      for (var ei = 0; ei < edges.length; ei++) {
        var e = edges[ei];
        var nd = dist[u] + e.w;
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          prev[e.to] = u;
        }
      }
    }
    return { dist: dist, prev: prev };
  }

  function calcMtrRoute(fromPt, toPt, toStopId) {
    var fromNear = nearStations(fromPt);
    var toNear = nearStations(toPt);
    if (!fromNear.length || !toNear.length) return null;

    var best = null;
    for (var fi = 0; fi < fromNear.length; fi++) {
      var fn = fromNear[fi];
      var res = dijkstraFrom(fn.idx);
      for (var ti = 0; ti < toNear.length; ti++) {
        var tn = toNear[ti];
        if (fn.idx === tn.idx) continue;
        var minNode = -1, minRide = Infinity;
        for (var li = 0; li < tn.st.lines.length; li++) {
          var nId = NODE_IDX[tn.idx + '|' + tn.st.lines[li]];
          if (res.dist[nId] < minRide) {
            minRide = res.dist[nId];
            minNode = nId;
          }
        }
        if (minNode < 0 || !isFinite(minRide)) continue;
        var totalMin = fn.walkMin + 2.5 + minRide + 2.5 + tn.walkMin;
        if (!best || totalMin < best.totalMin) {
          best = {
            totalMin: totalMin,
            fromWalkMin: fn.walkMin,
            toWalkMin: tn.walkMin,
            fromStation: fn.st,
            toStation: tn.st,
            res: res,
            endNode: minNode
          };
        }
      }
    }
    if (!best) return null;

    var nodePath = [];
    for (var cur = best.endNode; cur >= 0; cur = best.res.prev[cur]) {
      nodePath.push(NODES[cur]);
    }
    nodePath.reverse();

    var segments = [];
    for (var pi = 0; pi < nodePath.length; pi++) {
      var nd = nodePath[pi];
      var stObj = ST[nd.s];
      if (!segments.length || segments[segments.length - 1].line !== nd.L) {
        segments.push({
          line: nd.L,
          lineName: LINE_ZH[nd.L] || (MTR_DATA.lineNames && MTR_DATA.lineNames[nd.L]) || nd.L,
          color: LINE_COLORS[nd.L] || '#1A73E8',
          stations: [stObj]
        });
      } else {
        var lastSeg = segments[segments.length - 1];
        if (lastSeg.stations[lastSeg.stations.length - 1].code !== stObj.code) {
          lastSeg.stations.push(stObj);
        }
      }
    }

    var totalStops = 0;
    for (var si3 = 0; si3 < segments.length; si3++) {
      var segObj = segments[si3];
      segObj.stopsCount = Math.max(0, segObj.stations.length - 1);
      totalStops += segObj.stopsCount;
      segObj.fromStation = segObj.stations[0];
      segObj.toStation = segObj.stations[segObj.stations.length - 1];
    }

    var exitHint = toStopId ? (EXIT_HINTS[best.toStation.name + '->' + toStopId] || '') : '';
    return {
      totalMin: Math.round(best.totalMin),
      fromWalkMin: Math.max(1, Math.round(best.fromWalkMin)),
      toWalkMin: Math.max(1, Math.round(best.toWalkMin)),
      fromStation: best.fromStation,
      toStation: best.toStation,
      exitHint: exitHint,
      totalStops: totalStops,
      segments: segments
    };
  }

  // ===== 2. OSRM 真实街道算路 + 中文转向翻译 =====
  var routeCache = {};

  function modToZh(mod) {
    var map = {
      'left': '左转',
      'right': '右转',
      'slight left': '向左前方转',
      'slight right': '向右前方转',
      'sharp left': '向左急转',
      'sharp right': '向右急转',
      'straight': '直行',
      'uturn': '掉头'
    };
    return map[mod] || '前行';
  }

  function formatDist(m) {
    if (m >= 1000) return (m / 1000).toFixed(1) + ' 公里';
    return Math.max(10, Math.round(m / 10) * 10) + ' 米';
  }

  function stepToZh(step) {
    var mv = step.maneuver || {};
    var type = mv.type || '';
    var mod = mv.modifier || '';
    var road = step.name ? ('「' + step.name + '」') : '前方道路';
    var distStr = formatDist(step.distance || 0);
    if (type === 'depart') return '从起点出发，沿 ' + road + ' 走 ' + distStr;
    if (type === 'arrive') return '到达目的地附近';
    if (type === 'roundabout' || type === 'rotary') return '进入环岛往 ' + road + ' 方向，走 ' + distStr;
    return modToZh(mod) + '进入 ' + road + '，走 ' + distStr;
  }

  function fetchOsrm(profile, fromPt, toPt) {
    var key = profile + '|' + fromPt.lat.toFixed(5) + ',' + fromPt.lng.toFixed(5) + '|' + toPt.lat.toFixed(5) + ',' + toPt.lng.toFixed(5);
    if (routeCache[key]) return Promise.resolve(routeCache[key]);

    var base = profile === 'driving'
      ? 'https://routing.openstreetmap.de/routed-car/route/v1/driving/'
      : 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/';
    var url = base + fromPt.lng.toFixed(6) + ',' + fromPt.lat.toFixed(6) + ';' +
      toPt.lng.toFixed(6) + ',' + toPt.lat.toFixed(6) +
      '?overview=full&geometries=geojson&steps=true';

    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, 5500) : null;

    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function(r) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function(data) {
        if (!data || data.code !== 'Ok' || !data.routes || !data.routes.length) {
          throw new Error('No route');
        }
        var rt = data.routes[0];
        var coords = (rt.geometry && rt.geometry.coordinates || []).map(function(c) {
          return [c[1], c[0]];
        });
        var steps = [];
        var rawSteps = (rt.legs && rt.legs[0] && rt.legs[0].steps) || [];
        for (var i = 0; i < rawSteps.length; i++) {
          if (rawSteps[i].distance < 8 && rawSteps[i].maneuver && rawSteps[i].maneuver.type !== 'arrive' && rawSteps[i].maneuver.type !== 'depart') continue;
          steps.push(stepToZh(rawSteps[i]));
        }
        var out = {
          ok: true,
          distanceM: rt.distance,
          durationMin: profile === 'driving'
            ? Math.max(2, Math.round(rt.duration / 60))
            : Math.max(1, Math.round(rt.distance / 72)), // 按正常逛街步行72米/分更贴近实际
          coords: coords,
          steps: steps
        };
        routeCache[key] = out;
        return out;
      })
      .catch(function() {
        if (timer) clearTimeout(timer);
        var straight = haversineM(fromPt, toPt);
        var estDist = Math.round(straight * (profile === 'driving' ? 1.35 : 1.25));
        return {
          ok: false,
          distanceM: estDist,
          durationMin: profile === 'driving' ? Math.max(3, Math.round(estDist / 350)) : Math.max(1, Math.round(estDist / 72)),
          coords: [[fromPt.lat, fromPt.lng], [toPt.lat, toPt.lng]],
          steps: ['当前算路网络繁忙或处于离线状态，已为你标出两点方位与预估距离，也可点击右上角「🧭 谷歌App」拉起谷歌导航。']
        };
      });
  }

  function estimateRedTaxiHkd(distM) {
    if (distM <= 2000) return 29;
    var extraSteps = Math.ceil((distM - 2000) / 200);
    var fare = 29 + extraSteps * 2.1;
    if (fare > 103.5) {
      // 香港市区红的跳表长途递减近似
      fare = 103.5 + (extraSteps - 35) * 1.4;
    }
    return Math.round(fare);
  }

  // ===== 3. Leaflet 地图与 UI 状态管理 =====
  var states = {
    d1: { initialized: false, map: null, baseLayer: null, baseType: 'gmap_m', layerGroup: null, gpsLayer: null, mode: 'overview', fromKey: 'gps', toId: 'd1-5', stepsOpen: false, fullscreen: false, renderSeq: 0 },
    d2: { initialized: false, map: null, baseLayer: null, baseType: 'gmap_m', layerGroup: null, gpsLayer: null, mode: 'overview', fromKey: 'd2-0', toId: 'd2-1', stepsOpen: false, fullscreen: false, renderSeq: 0 },
    d3: { initialized: false, map: null, baseLayer: null, baseType: 'gmap_m', layerGroup: null, gpsLayer: null, mode: 'overview', fromKey: 'd3-0', toId: 'd3-1', stepsOpen: false, fullscreen: false, renderSeq: 0 }
  };

  var userGps = null; // { lat, lng, acc }
  var gpsWatchId = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isBrowser() {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }

  function getStopById(dayKey, id) {
    var list = DAY_STOPS[dayKey] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function getStopIndex(dayKey, id) {
    var list = DAY_STOPS[dayKey] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return i;
    }
    return 0;
  }

  function getFromPoint(dayKey) {
    var st = states[dayKey];
    if (st.fromKey === 'gps' && userGps) {
      return { lat: userGps.lat, lng: userGps.lng, name: '我的实时位置', isGps: true };
    }
    if (st.fromKey === 'gps') {
      // 未开启GPS时，如果起点选了gps，回退为当前终点的前一站
      var toIdx = getStopIndex(dayKey, st.toId);
      var prevIdx = Math.max(0, toIdx - 1);
      return DAY_STOPS[dayKey][prevIdx];
    }
    return getStopById(dayKey, st.fromKey);
  }

  function createTileLayer(type) {
    var L = globalScope.L;
    if (type === 'gmap_y') {
      return L.tileLayer('https://mt1.google.com/vt/lyrs=y&hl=zh-CN&x={x}&y={y}&z={z}', { maxZoom: 20, attribution: 'Google' });
    }
    if (type === 'carto') {
      return L.tileLayer('https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png', { maxZoom: 19, attribution: 'CARTO' });
    }
    return L.tileLayer('https://mt1.google.com/vt/lyrs=m&hl=zh-CN&x={x}&y={y}&z={z}', { maxZoom: 20, attribution: 'Google' });
  }

  function makePinIcon(label, kind) {
    var L = globalScope.L;
    return L.divIcon({
      className: 'hk-pin-wrap',
      html: '<div class="hk-pin ' + (kind || 'normal') + '">' + escapeHtml(label) + '</div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
  }

  function makeTagIcon(text, bgColor) {
    var L = globalScope.L;
    return L.divIcon({
      className: 'hk-tag-wrap',
      html: '<div class="hk-tag" style="background:' + (bgColor || '#18181B') + ';">' + escapeHtml(text) + '</div>',
      iconSize: null,
      iconAnchor: [0, 12]
    });
  }

  function updateGoogleFallbackBtn(dayKey) {
    var st = states[dayKey];
    var btn = document.getElementById('nav-gapp-' + dayKey);
    if (!btn) return;
    var toStop = getStopById(dayKey, st.toId);
    if (st.mode === 'overview') {
      var first = DAY_STOPS[dayKey][0];
      var last = DAY_STOPS[dayKey][DAY_STOPS[dayKey].length - 1];
      var mids = DAY_STOPS[dayKey].slice(1, -1).slice(0, 7).map(function(s) { return encodeURIComponent(s.gmap); }).join('%7C');
      btn.href = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(first.gmap) + '&destination=' + encodeURIComponent(last.gmap) + (mids ? '&waypoints=' + mids : '') + '&travelmode=walking';
      return;
    }
    var fromPt = getFromPoint(dayKey);
    var originParam = fromPt.isGps ? (fromPt.lat.toFixed(6) + ',' + fromPt.lng.toFixed(6)) : (fromPt.gmap || (fromPt.lat + ',' + fromPt.lng));
    var tm = st.mode === 'walking' ? 'walking' : (st.mode === 'driving' ? 'driving' : 'transit');
    btn.href = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(originParam) + '&destination=' + encodeURIComponent(toStop.gmap) + '&travelmode=' + tm;
  }

  function setPanel(dayKey, badgeHtml, summaryText, stepsList, showToggle) {
    var sumEl = document.getElementById('nav-sum-' + dayKey);
    var listEl = document.getElementById('nav-steps-' + dayKey);
    var togBtn = document.getElementById('nav-tog-' + dayKey);
    if (sumEl) sumEl.innerHTML = badgeHtml + ' <span>' + escapeHtml(summaryText) + '</span>';
    if (togBtn) togBtn.style.display = showToggle ? 'inline-flex' : 'none';
    if (listEl) {
      if (!stepsList || !stepsList.length) {
        listEl.innerHTML = '';
        listEl.classList.remove('open');
      } else {
        var h = '<ol class="nav-step-ol">';
        for (var i = 0; i < stepsList.length; i++) {
          h += '<li>' + stepsList[i] + '</li>';
        }
        h += '</ol>';
        listEl.innerHTML = h;
        listEl.classList.toggle('open', states[dayKey].stepsOpen);
      }
    }
    if (togBtn) {
      togBtn.textContent = states[dayKey].stepsOpen ? '收起指引 ▴' : '展开逐弯指引 ▾';
    }
  }

  function isNearPort(pt) {
    return haversineM(pt, { lat: 22.5014, lng: 113.9458 }) < 1300;
  }

  function isWanChaiToCwb(fromPt, toStop) {
    var nearWc = haversineM(fromPt, { lat: 22.27567, lng: 114.17112 }) < 600;
    var nearCwb = haversineM(toStop, { lat: 22.28000, lng: 114.18400 }) < 700;
    return nearWc && nearCwb;
  }

  function drawGpsDot(dayKey) {
    var st = states[dayKey];
    var L = globalScope.L;
    if (!st.map || !st.gpsLayer) return;
    st.gpsLayer.clearLayers();
    if (!userGps) return;
    L.circle([userGps.lat, userGps.lng], {
      radius: Math.min(80, Math.max(18, userGps.acc || 25)),
      color: '#1A73E8',
      weight: 1,
      fillColor: '#1A73E8',
      fillOpacity: 0.14
    }).addTo(st.gpsLayer);
    L.marker([userGps.lat, userGps.lng], {
      icon: L.divIcon({
        className: 'gps-dot-wrap',
        html: '<div class="gps-dot"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      }),
      zIndexOffset: 900
    }).addTo(st.gpsLayer).bindTooltip('我的位置');
  }

  function syncUiControls(dayKey) {
    var st = states[dayKey];
    var fromSel = document.getElementById('nav-from-' + dayKey);
    var toSel = document.getElementById('nav-to-' + dayKey);
    if (fromSel) {
      var gpsOpt = fromSel.querySelector('option[value="gps"]');
      if (gpsOpt) {
        gpsOpt.textContent = userGps ? '📍 我的实时位置 (已定位)' : '📍 自动起点 / 点此定位';
      }
      if (fromSel.value !== st.fromKey) fromSel.value = st.fromKey;
    }
    if (toSel && toSel.value !== st.toId) toSel.value = st.toId;

    var strip = document.getElementById('map-strip-' + dayKey);
    if (strip) {
      var chips = strip.querySelectorAll('.leg-chip');
      for (var i = 0; i < chips.length; i++) {
        var cid = chips[i].getAttribute('data-stop');
        var act = (st.mode === 'overview' && cid === 'overview') || (st.mode !== 'overview' && cid === st.toId);
        chips[i].classList.toggle('active', act);
        if (act && chips[i].scrollIntoView) {
          chips[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
    }

    var mbar = document.getElementById('nav-modes-' + dayKey);
    if (mbar) {
      var mbtns = mbar.querySelectorAll('.mode-pill');
      for (var j = 0; j < mbtns.length; j++) {
        mbtns[j].classList.toggle('active', mbtns[j].getAttribute('data-mode') === st.mode);
      }
    }
    updateGoogleFallbackBtn(dayKey);
  }

  function renderMapRoute(dayKey) {
    var st = states[dayKey];
    var L = globalScope.L;
    if (!st.initialized || !st.map || !L) return;

    syncUiControls(dayKey);
    drawGpsDot(dayKey);

    var seq = ++st.renderSeq;
    var lg = st.layerGroup;
    lg.clearLayers();

    var stops = DAY_STOPS[dayKey];
    if (st.mode === 'overview') {
      var lineCoords = [];
      for (var i = 0; i < stops.length; i++) {
        var s = stops[i];
        lineCoords.push([s.lat, s.lng]);
        var numTxt = s.short.split(' ')[0];
        var mk = L.marker([s.lat, s.lng], { icon: makePinIcon(numTxt, i === 0 ? 'start' : (i === stops.length - 1 ? 'end' : 'normal')) }).addTo(lg);
        mk.bindPopup(
          '<div style="font-size:13px;line-height:1.5;min-width:170px;">' +
          '<strong>' + escapeHtml(s.name) + '</strong><br>' +
          '<button type="button" onclick="HKNav.goToStop(\'' + dayKey + '\',\'' + s.id + '\')" style="margin-top:6px;padding:5px 10px;border-radius:8px;border:none;background:#1A73E8;color:#fff;font-weight:600;cursor:pointer;">🗺️ 在页内导航到这里</button> ' +
          '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(s.gmap) + '&travelmode=transit" style="display:inline-block;margin-top:6px;padding:4px 8px;border-radius:8px;border:1px solid #ccc;color:#18181B;text-decoration:none;font-size:12px;">谷歌App</a>' +
          '</div>'
        );
      }
      L.polyline(lineCoords, { color: '#1A73E8', weight: 3, dashArray: '6, 6', opacity: 0.78 }).addTo(lg);
      if (stops.length) {
        st.map.fitBounds(L.latLngBounds(lineCoords), { padding: [32, 32] });
      }
      setPanel(
        dayKey,
        '<span class="m-badge mb-all">🗺️ 全天总览</span>',
        '共 ' + stops.length + ' 个点位，点地图上任意大头针或上方编号，立刻在页内算路！',
        [],
        false
      );
      return;
    }

    var fromPt = getFromPoint(dayKey);
    var toStop = getStopById(dayKey, st.toId);
    if (fromPt.id && toStop.id && fromPt.id === toStop.id && !fromPt.isGps) {
      setPanel(dayKey, '<span class="m-badge mb-walk">📍 已在终点</span>', '起点和终点相同，请在下方切换起点或目的地', [], false);
      st.map.setView([toStop.lat, toStop.lng], 17);
      L.marker([toStop.lat, toStop.lng], { icon: makePinIcon('终', 'end') }).addTo(lg);
      return;
    }

    // 起点与终点标记
    L.marker([fromPt.lat, fromPt.lng], { icon: makePinIcon('起', 'start'), zIndexOffset: 500 }).addTo(lg).bindTooltip(fromPt.name || '起点');
    L.marker([toStop.lat, toStop.lng], { icon: makePinIcon('终', 'end'), zIndexOffset: 500 }).addTo(lg).bindTooltip(toStop.name);

    if (st.mode === 'walking' || st.mode === 'driving') {
      var isWalk = (st.mode === 'walking');
      var badge = isWalk ? '<span class="m-badge mb-walk">🚶 步行</span>' : '<span class="m-badge mb-drive">🚗 打车/开车</span>';
      setPanel(dayKey, badge, '正在计算真实香港街道' + (isWalk ? '步行' : '驾车') + '路线...', [], false);
      st.map.fitBounds(L.latLngBounds([[fromPt.lat, fromPt.lng], [toStop.lat, toStop.lng]]), { padding: [44, 44] });

      fetchOsrm(isWalk ? 'foot' : 'driving', fromPt, toStop).then(function(rt) {
        if (seq !== st.renderSeq) return;
        L.polyline(rt.coords, {
          color: isWalk ? '#1A73E8' : '#059669',
          weight: 5,
          opacity: 0.9,
          dashArray: rt.ok ? (isWalk ? '2, 8' : null) : '6, 8'
        }).addTo(lg);
        st.map.fitBounds(L.latLngBounds(rt.coords), { padding: [38, 38] });

        var extra = '';
        if (!isWalk) {
          extra = ' · 红的参考约 HK$' + estimateRedTaxiHkd(rt.distanceM);
        }
        var note = rt.ok ? '' : '（离线方位线）';
        var sum = (isWalk ? '步行约 ' : '车程约 ') + rt.durationMin + ' 分钟 · ' + formatDist(rt.distanceM) + extra + note;
        setPanel(dayKey, badge, sum, rt.steps, true);
      });
      return;
    }

    // 🚇 港铁 / 口岸巴 / 叮叮 模式
    if (isNearPort(fromPt) !== isNearPort(toStop)) {
      var portLine = [[fromPt.lat, fromPt.lng], [toStop.lat, toStop.lng]];
      L.polyline(portLine, { color: '#EA580C', weight: 4, dashArray: '8, 6', opacity: 0.9 }).addTo(lg);
      st.map.fitBounds(L.latLngBounds(portLine), { padding: [42, 42] });
      var toCity = isNearPort(fromPt);
      var stepsPort = toCity
        ? [
            '<b>方案1（直通巴最省力）：</b>过深圳湾口岸直走至 <b>橙色「环岛中港通」柜台</b> 坐旺角朗豪坊线（45–60分钟，¥55 / HK$60）下车走 4 分钟。',
            '<b>方案2（B2P + 港铁）：</b>口岸坐 <b>屿巴 B2P</b>（1 站约 15 分钟，HK$11.3）到 <b>天水围站</b> → 屯马线(棕线) 5 站到美孚 → 同站换 荃湾线(红线) 5 站到旺角。',
            '<b>方案3（B3X + 港铁）：</b>口岸坐 <b>城巴 B3X</b> 到屯门市中心 → 走 6 分钟到屯门站转屯马线+荃湾线。'
          ]
        : [
            '<b>方案1（东荟城直通巴）：</b>在东荟城北面停车场/缆车站搭直通巴直回深圳湾口岸（每小时 1 班，约 45 分钟，HK$50–60）。',
            '<b>方案2（E33 + B3X）：</b>东涌市中心搭 <b>龙运 E33</b>（经屯赤隧道 20–30 分钟，HK$12.4）到屯门市中心，同站直接换 <b>城巴 B3X</b>（HK$16.5）回深圳湾口岸。'
          ];
      setPanel(
        dayKey,
        '<span class="m-badge mb-bus">🚌 口岸直通巴 / B2P</span>',
        toCity ? '深圳湾过关直达市区约 45–60 分钟（支持环岛中港通 / B2P转港铁）' : '东荟城直达深圳湾口岸约 45 分钟（不用回旺角，不走回头路）',
        stepsPort,
        true
      );
      return;
    }

    var mtr = calcMtrRoute(fromPt, toStop, toStop.id);
    if (!mtr) {
      setPanel(dayKey, '<span class="m-badge mb-walk">🚶 建议步行</span>', '起终点很近（步行 5 分钟内），直接走过去更快！', [], false);
      renderMapRouteModeFallback(dayKey, fromPt, toStop);
      return;
    }

    // 如果两站之间步行比港铁快得多（且在 12 分钟内），给出友好提醒但仍画出真实港铁
    var boundsPts = [[fromPt.lat, fromPt.lng], [toStop.lat, toStop.lng]];
    for (var sIdx = 0; sIdx < mtr.segments.length; sIdx++) {
      var seg = mtr.segments[sIdx];
      var segCoords = [];
      for (var pIdx = 0; pIdx < seg.stations.length; pIdx++) {
        var pst = seg.stations[pIdx];
        segCoords.push([pst.lat, pst.lng]);
        boundsPts.push([pst.lat, pst.lng]);
        L.circleMarker([pst.lat, pst.lng], {
          radius: (pIdx === 0 || pIdx === seg.stations.length - 1) ? 6 : 4,
          color: seg.color,
          weight: 2,
          fillColor: '#FFFFFF',
          fillOpacity: 1
        }).addTo(lg).bindTooltip(pst.name + '站');
      }
      L.polyline(segCoords, { color: seg.color, weight: 6, opacity: 0.92 }).addTo(lg);
    }
    L.marker([mtr.fromStation.lat, mtr.fromStation.lng], { icon: makeTagIcon('进: ' + mtr.fromStation.name, '#18181B'), zIndexOffset: 600 }).addTo(lg);
    L.marker([mtr.toStation.lat, mtr.toStation.lng], { icon: makeTagIcon('出: ' + mtr.toStation.name + (mtr.exitHint ? ' ' + mtr.exitHint : ''), '#C4272D'), zIndexOffset: 600 }).addTo(lg);

    st.map.fitBounds(L.latLngBounds(boundsPts), { padding: [40, 40] });

    // 同时拉取进站步行与出站步行真实街道折线
    Promise.all([
      fetchOsrm('foot', fromPt, mtr.fromStation),
      fetchOsrm('foot', mtr.toStation, toStop)
    ]).then(function(walks) {
      if (seq !== st.renderSeq) return;
      L.polyline(walks[0].coords, { color: '#1A73E8', weight: 3.5, dashArray: '4, 6', opacity: 0.85 }).addTo(lg);
      L.polyline(walks[1].coords, { color: '#1A73E8', weight: 3.5, dashArray: '4, 6', opacity: 0.85 }).addTo(lg);
    });

    var stepList = [];
    if (isWanChaiToCwb(fromPt, toStop)) {
      stepList.push('<b>🚃 体验首选（港岛叮叮车）：</b>走 2 分钟到庄士敦道 <b>「柯布连道」电车站</b> 乘东行叮叮车（HK$3.3，冲上二层前排！），坐 <b>4 站到「波斯富街」</b>（SOGO 旁）即到！');
    }
    stepList.push('<b>1. 步行进站：</b>从起点走约 <b>' + mtr.fromWalkMin + ' 分钟</b> 到港铁 <b>「' + mtr.fromStation.name + '站」</b>。');
    for (var j = 0; j < mtr.segments.length; j++) {
      var sg = mtr.segments[j];
      var action = j === 0 ? '搭乘 ' : '站内换乘 ';
      stepList.push('<b>' + (j + 2) + '. ' + action + '<span style="color:' + sg.color + ';">' + sg.lineName + '</span>：</b>从 <b>' + sg.fromStation.name + '</b> 坐 <b>' + sg.stopsCount + ' 站</b> 到 <b>' + sg.toStation.name + '</b>（沿途：' + sg.stations.map(function(x) { return x.name; }).join(' → ') + '）。');
    }
    stepList.push('<b>' + (mtr.segments.length + 2) + '. 出站步行：</b>在 <b>「' + mtr.toStation.name + '站」</b>' + (mtr.exitHint ? '从 <b>' + mtr.exitHint + '</b> ' : '按指示牌') + '出站，步行约 <b>' + mtr.toWalkMin + ' 分钟</b> 到终点。');

    var firstSeg = mtr.segments[0];
    var sumTxt = isWanChaiToCwb(fromPt, toStop)
      ? '叮叮车 4 站 (HK$3.3) / 或港铁 1 站，约 10–15 分钟'
      : ('约 ' + mtr.totalMin + ' 分钟 · ' + firstSeg.lineName + ' ' + mtr.totalStops + ' 站' + (mtr.segments.length > 1 ? '（含换乘）' : '') + ' · ' + mtr.fromStation.name + '→' + mtr.toStation.name + (mtr.exitHint ? ' ' + mtr.exitHint : ''));
    setPanel(dayKey, '<span class="m-badge mb-mtr">🚇 港铁路线</span>', sumTxt, stepList, true);
  }

  function renderMapRouteModeFallback(dayKey, fromPt, toStop) {
    states[dayKey].mode = 'walking';
    renderMapRoute(dayKey);
  }

  function initLeafletForDay(dayKey) {
    var st = states[dayKey];
    var L = globalScope.L;
    var el = document.getElementById('nav-map-' + dayKey);
    if (!el || !L || st.initialized) return;

    var firstStop = DAY_STOPS[dayKey][0];
    var map = L.map(el, { zoomControl: true, attributionControl: false }).setView([firstStop.lat, firstStop.lng], 15);
    var base = createTileLayer(st.baseType).addTo(map);
    var lg = L.layerGroup().addTo(map);
    var gl = L.layerGroup().addTo(map);

    st.map = map;
    st.baseLayer = base;
    st.layerGroup = lg;
    st.gpsLayer = gl;
    st.initialized = true;
    renderMapRoute(dayKey);
  }

  function buildStudioHtml(dayKey) {
    var stops = DAY_STOPS[dayKey];
    var dayTitles = { d1: 'Day 1 实景导航', d2: 'Day 2 实景导航', d3: 'Day 3 实景导航' };

    var chips = '<button class="leg-chip" type="button" data-stop="overview" onclick="HKNav.setOverview(\'' + dayKey + '\')">🗺️ 全天总览</button>';
    var optsFrom = '<option value="gps">📍 自动起点 / 点此定位</option>';
    var optsTo = '';
    for (var i = 0; i < stops.length; i++) {
      var s = stops[i];
      chips += '<button class="leg-chip" type="button" data-stop="' + s.id + '" onclick="HKNav.goToStop(\'' + dayKey + '\',\'' + s.id + '\')">' + escapeHtml(s.short) + '</button>';
      optsFrom += '<option value="' + s.id + '">' + escapeHtml(s.short) + '</option>';
      optsTo += '<option value="' + s.id + '">' + escapeHtml(s.short) + '</option>';
    }

    return '<div class="nav-head">' +
        '<div class="nav-title">🗺️ ' + dayTitles[dayKey] + '</div>' +
        '<div class="nav-actions">' +
          '<button class="nav-btn" type="button" id="nav-base-' + dayKey + '" onclick="HKNav.cycleBase(\'' + dayKey + '\')">🛰️ 底图</button>' +
          '<button class="nav-btn" type="button" id="nav-gps-' + dayKey + '" onclick="HKNav.locate(\'' + dayKey + '\')">📍 定位</button>' +
          '<button class="nav-btn" type="button" id="nav-fs-' + dayKey + '" onclick="HKNav.toggleFs(\'' + dayKey + '\')">⛶ 全屏</button>' +
          '<a class="nav-btn primary" id="nav-gapp-' + dayKey + '" target="_blank" rel="noopener" href="#">🧭 谷歌App</a>' +
        '</div>' +
      '</div>' +
      '<div class="leg-strip" id="map-strip-' + dayKey + '">' + chips + '</div>' +
      '<div class="od-bar">' +
        '<div class="od-col"><span class="od-lbl">起点</span><select class="od-select" id="nav-from-' + dayKey + '" onchange="HKNav.onOdChange(\'' + dayKey + '\')">' + optsFrom + '</select></div>' +
        '<span class="od-arrow">→</span>' +
        '<div class="od-col"><span class="od-lbl">终点</span><select class="od-select" id="nav-to-' + dayKey + '" onchange="HKNav.onOdChange(\'' + dayKey + '\')">' + optsTo + '</select></div>' +
      '</div>' +
      '<div class="mode-bar" id="nav-modes-' + dayKey + '">' +
        '<button class="mode-pill" type="button" data-mode="overview" onclick="HKNav.setMode(\'' + dayKey + '\',\'overview\')">🗺️ 总览</button>' +
        '<button class="mode-pill" type="button" data-mode="walking" onclick="HKNav.setMode(\'' + dayKey + '\',\'walking\')">🚶 步行</button>' +
        '<button class="mode-pill" type="button" data-mode="mtr" onclick="HKNav.setMode(\'' + dayKey + '\',\'mtr\')">🚇 港铁</button>' +
        '<button class="mode-pill" type="button" data-mode="driving" onclick="HKNav.setMode(\'' + dayKey + '\',\'driving\')">🚗 打车</button>' +
      '</div>' +
      '<div class="nav-canvas" id="nav-map-' + dayKey + '"></div>' +
      '<div class="nav-panel">' +
        '<div class="nav-sum-row">' +
          '<div class="nav-sum-txt" id="nav-sum-' + dayKey + '"></div>' +
          '<button class="nav-tog-btn" type="button" id="nav-tog-' + dayKey + '" onclick="HKNav.toggleSteps(\'' + dayKey + '\')">展开逐弯指引 ▾</button>' +
        '</div>' +
        '<div class="nav-steps-box" id="nav-steps-' + dayKey + '"></div>' +
      '</div>';
  }

  var HKNav = {
    DAY_STOPS: DAY_STOPS,
    LINE_COLORS: LINE_COLORS,
    calcMtrRoute: calcMtrRoute,

    initAll: function() {
      if (!isBrowser()) return;
      var days = ['d1', 'd2', 'd3'];
      for (var i = 0; i < days.length; i++) {
        var box = document.getElementById('map-body-' + days[i]);
        if (box) box.innerHTML = buildStudioHtml(days[i]);
        syncUiControls(days[i]);
      }
    },

    ensureLoaded: function(dayKey) {
      if (!states[dayKey]) return;
      if (!states[dayKey].initialized) {
        initLeafletForDay(dayKey);
      } else if (states[dayKey].map) {
        setTimeout(function() { states[dayKey].map.invalidateSize(); }, 60);
      }
    },

    setOverview: function(dayKey) {
      var st = states[dayKey];
      if (!st) return;
      st.mode = 'overview';
      this.ensureLoaded(dayKey);
      renderMapRoute(dayKey);
    },

    goToStop: function(dayKey, stopId) {
      var st = states[dayKey];
      if (!st) return;
      var target = getStopById(dayKey, stopId);
      var idx = getStopIndex(dayKey, target.id);
      st.toId = target.id;
      st.fromKey = userGps ? 'gps' : DAY_STOPS[dayKey][Math.max(0, idx - 1)].id;
      st.mode = (target.mode === 'transit') ? 'mtr' : (target.mode || 'walking');
      st.stepsOpen = false;
      this.ensureLoaded(dayKey);
      renderMapRoute(dayKey);
    },

    focusCard: function(dayKey, cardId) {
      this.goToStop(dayKey, cardId);
      var studio = document.getElementById('map-studio-' + dayKey);
      if (studio && studio.scrollIntoView) {
        studio.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    setMode: function(dayKey, mode) {
      var st = states[dayKey];
      if (!st) return;
      st.mode = mode;
      st.stepsOpen = false;
      this.ensureLoaded(dayKey);
      renderMapRoute(dayKey);
    },

    onOdChange: function(dayKey) {
      var st = states[dayKey];
      var fromSel = document.getElementById('nav-from-' + dayKey);
      var toSel = document.getElementById('nav-to-' + dayKey);
      if (!st || !fromSel || !toSel) return;
      st.fromKey = fromSel.value;
      st.toId = toSel.value;
      if (st.mode === 'overview') {
        var toObj = getStopById(dayKey, st.toId);
        st.mode = (toObj.mode === 'transit') ? 'mtr' : (toObj.mode || 'walking');
      }
      if (st.fromKey === 'gps' && !userGps) {
        this.locate(dayKey);
      } else {
        this.ensureLoaded(dayKey);
        renderMapRoute(dayKey);
      }
    },

    toggleSteps: function(dayKey) {
      var st = states[dayKey];
      if (!st) return;
      st.stepsOpen = !st.stepsOpen;
      var box = document.getElementById('nav-steps-' + dayKey);
      var btn = document.getElementById('nav-tog-' + dayKey);
      if (box) box.classList.toggle('open', st.stepsOpen);
      if (btn) btn.textContent = st.stepsOpen ? '收起指引 ▴' : '展开逐弯指引 ▾';
    },

    toggleFs: function(dayKey) {
      var st = states[dayKey];
      var studio = document.getElementById('map-studio-' + dayKey);
      var btn = document.getElementById('nav-fs-' + dayKey);
      if (!st || !studio || !btn) return;
      st.fullscreen = !st.fullscreen;
      studio.classList.toggle('fullscreen', st.fullscreen);
      document.body.style.overflow = st.fullscreen ? 'hidden' : '';
      btn.textContent = st.fullscreen ? '✕ 退出' : '⛶ 全屏';
      if (st.map) {
        setTimeout(function() {
          st.map.invalidateSize();
          renderMapRoute(dayKey);
        }, 120);
      }
    },

    cycleBase: function(dayKey) {
      var st = states[dayKey];
      var btn = document.getElementById('nav-base-' + dayKey);
      if (!st || !st.map) return;
      var order = ['gmap_m', 'gmap_y', 'carto'];
      var labels = { gmap_m: '🛰️ 街道', gmap_y: '🛰️ 卫星', carto: '🗺️ 简洁' };
      var next = order[(order.indexOf(st.baseType) + 1) % order.length];
      st.baseType = next;
      if (st.baseLayer) st.map.removeLayer(st.baseLayer);
      st.baseLayer = createTileLayer(next).addTo(st.map);
      if (btn) btn.textContent = labels[next];
    },

    locate: function(dayKey) {
      var st = states[dayKey];
      var btn = document.getElementById('nav-gps-' + dayKey);
      if (!isBrowser() || !navigator.geolocation) {
        if (btn) btn.textContent = '📍 不支持';
        return;
      }
      if (btn) btn.textContent = '📍 定位中';
      var self = this;
      navigator.geolocation.getCurrentPosition(
        function(pos) {
          userGps = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            acc: pos.coords.accuracy
          };
          if (btn) btn.textContent = '📍 已定位';
          st.fromKey = 'gps';
          self.ensureLoaded(dayKey);
          drawGpsDot(dayKey);
          if (st.mode === 'overview' && st.map) {
            st.map.setView([userGps.lat, userGps.lng], 16);
          } else {
            renderMapRoute(dayKey);
          }
          if (gpsWatchId === null && navigator.geolocation.watchPosition) {
            gpsWatchId = navigator.geolocation.watchPosition(function(wp) {
              userGps = { lat: wp.coords.latitude, lng: wp.coords.longitude, acc: wp.coords.accuracy };
              ['d1', 'd2', 'd3'].forEach(function(dk) {
                if (states[dk].initialized) drawGpsDot(dk);
              });
            }, function() {}, { enableHighAccuracy: true, maximumAge: 15000 });
          }
        },
        function() {
          if (btn) btn.textContent = '📍 未授权';
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 20000 }
      );
    }
  };

  if (isBrowser()) {
    globalScope.HKNav = HKNav;
    globalScope.ensureMapLoaded = function(dk) { HKNav.ensureLoaded(dk); };
    globalScope.focusCardOnMap = function(dk, cid) { HKNav.focusCard(dk, cid); };
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HKNav;
  }
})(typeof window !== 'undefined' ? window : globalThis);
