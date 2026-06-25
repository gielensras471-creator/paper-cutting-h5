/**
 * 图表3：剪纸国家级代表性传承人画像
 * 形式：性别环形图 + 批次柱状图 + 省份排名图 + 项目关联图 + 卡片筛选
 *
 * 使用前确认：
 * 1. index.html 中已先引入 ./libs/echarts.min.js
 * 2. 页面中存在对应图表容器
 */

(function () {
  const inheritorPayload = {
  "records": [
    {
      "id": 1,
      "serialNo": "01-0066",
      "name": "周兆明",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（蔚县剪纸）",
      "subProject": "蔚县剪纸",
      "province": "河北省",
      "cityOrCounty": "蔚县",
      "declarationRegion": "河北省蔚县",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 2,
      "serialNo": "01-0067",
      "name": "张冬阁",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（丰宁满族剪纸）",
      "subProject": "丰宁满族剪纸",
      "province": "河北省",
      "cityOrCounty": "丰宁满族自治县",
      "declarationRegion": "河北省丰宁满族自治县",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 3,
      "serialNo": "01-0068",
      "name": "王计汝",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（中阳剪纸）",
      "subProject": "中阳剪纸",
      "province": "山西省",
      "cityOrCounty": "中阳县",
      "declarationRegion": "山西省中阳县",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 4,
      "serialNo": "01-0069",
      "name": "汪秀霞",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（医巫闾山满族剪纸）",
      "subProject": "医巫闾山满族剪纸",
      "province": "辽宁省",
      "cityOrCounty": "锦州市",
      "declarationRegion": "辽宁省锦州市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 5,
      "serialNo": "01-0070",
      "name": "赵志国",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（医巫闾山满族剪纸）",
      "subProject": "医巫闾山满族剪纸",
      "province": "辽宁省",
      "cityOrCounty": "锦州市",
      "declarationRegion": "辽宁省锦州市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 6,
      "serialNo": "01-0071",
      "name": "张秀芳",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（扬州剪纸）",
      "subProject": "扬州剪纸",
      "province": "江苏省",
      "cityOrCounty": "扬州市",
      "declarationRegion": "江苏省扬州市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 7,
      "serialNo": "01-0072",
      "name": "林邦栋",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（乐清细纹刻纸）",
      "subProject": "乐清细纹刻纸",
      "province": "浙江省",
      "cityOrCounty": "乐清市",
      "declarationRegion": "浙江省乐清市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 8,
      "serialNo": "01-0073",
      "name": "陈余华",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（乐清细纹刻纸）",
      "subProject": "乐清细纹刻纸",
      "province": "浙江省",
      "cityOrCounty": "乐清市",
      "declarationRegion": "浙江省乐清市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 9,
      "serialNo": "01-0074",
      "name": "思华章",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（傣族剪纸）",
      "subProject": "傣族剪纸",
      "province": "云南省",
      "cityOrCounty": "潞西市",
      "declarationRegion": "云南省潞西市",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 10,
      "serialNo": "01-0075",
      "name": "李秀芳",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（安塞剪纸）",
      "subProject": "安塞剪纸",
      "province": "陕西省",
      "cityOrCounty": "安塞县",
      "declarationRegion": "陕西省安塞县",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 11,
      "serialNo": "01-0076",
      "name": "高金爱",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（安塞剪纸）",
      "subProject": "安塞剪纸",
      "province": "陕西省",
      "cityOrCounty": "安塞县",
      "declarationRegion": "陕西省安塞县",
      "announcementYear": 2007,
      "batch": "第一批",
      "batchNo": 1,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 12,
      "serialNo": "03-1223",
      "name": "陈永才",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "cityOrCounty": "佛山市",
      "declarationRegion": "广东省佛山市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 13,
      "serialNo": "03-1224",
      "name": "倪秀梅",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（方正剪纸）",
      "subProject": "方正剪纸",
      "province": "黑龙江省",
      "cityOrCounty": "方正县",
      "declarationRegion": "黑龙江省方正县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 14,
      "serialNo": "03-1225",
      "name": "张方林",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（南京剪纸）",
      "subProject": "南京剪纸",
      "province": "江苏省",
      "cityOrCounty": "南京市",
      "declarationRegion": "江苏省南京市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 15,
      "serialNo": "03-1226",
      "name": "王桂英",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（徐州剪纸）",
      "subProject": "徐州剪纸",
      "province": "江苏省",
      "cityOrCounty": "徐州市",
      "declarationRegion": "江苏省徐州市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 16,
      "serialNo": "03-1227",
      "name": "杨兆群",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（金坛刻纸）",
      "subProject": "金坛刻纸",
      "province": "江苏省",
      "cityOrCounty": "金坛市",
      "declarationRegion": "江苏省金坛市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 17,
      "serialNo": "03-1228",
      "name": "吴善增",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（浦江剪纸）",
      "subProject": "浦江剪纸",
      "province": "浙江省",
      "cityOrCounty": "浦江县",
      "declarationRegion": "浙江省浦江县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 18,
      "serialNo": "03-1229",
      "name": "陈秋日",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（漳浦剪纸）",
      "subProject": "漳浦剪纸",
      "province": "福建省",
      "cityOrCounty": "漳浦县",
      "declarationRegion": "福建省漳浦县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 19,
      "serialNo": "03-1230",
      "name": "袁秀莹",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（柘荣剪纸）",
      "subProject": "柘荣剪纸",
      "province": "福建省",
      "cityOrCounty": "柘荣县",
      "declarationRegion": "福建省柘荣县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 20,
      "serialNo": "03-1231",
      "name": "刘诗英",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（瑞昌剪纸）",
      "subProject": "瑞昌剪纸",
      "province": "江西省",
      "cityOrCounty": "瑞昌市",
      "declarationRegion": "江西省瑞昌市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 21,
      "serialNo": "03-1232",
      "name": "范祚信",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（高密剪纸）",
      "subProject": "高密剪纸",
      "province": "山东省",
      "cityOrCounty": "高密市",
      "declarationRegion": "山东省高密市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 22,
      "serialNo": "03-1233",
      "name": "栾淑荣",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（烟台剪纸）",
      "subProject": "烟台剪纸",
      "province": "山东省",
      "cityOrCounty": "烟台市",
      "declarationRegion": "山东省烟台市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 23,
      "serialNo": "03-1234",
      "name": "杨春枝",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（卢氏剪纸）",
      "subProject": "卢氏剪纸",
      "province": "河南省",
      "cityOrCounty": "卢氏县",
      "declarationRegion": "河南省卢氏县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 24,
      "serialNo": "03-1235",
      "name": "张家忠",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（鄂州雕花剪纸）",
      "subProject": "鄂州雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "鄂州市",
      "declarationRegion": "湖北省鄂州市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 25,
      "serialNo": "03-1236",
      "name": "胡敬先",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（仙桃雕花剪纸）",
      "subProject": "仙桃雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "仙桃市",
      "declarationRegion": "湖北省仙桃市",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 26,
      "serialNo": "03-1237",
      "name": "邓兴隆",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（踏虎凿花）",
      "subProject": "踏虎凿花",
      "province": "湖南省",
      "cityOrCounty": "泸溪县",
      "declarationRegion": "湖南省泸溪县",
      "announcementYear": 2009,
      "batch": "第三批",
      "batchNo": 3,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 27,
      "serialNo": "04-1752",
      "name": "周广",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（蔚县剪纸）",
      "subProject": "蔚县剪纸",
      "province": "河北省",
      "cityOrCounty": "蔚县",
      "declarationRegion": "河北省蔚县",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 28,
      "serialNo": "04-1753",
      "name": "周淑英",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（蔚县剪纸）",
      "subProject": "蔚县剪纸",
      "province": "河北省",
      "cityOrCounty": "蔚县",
      "declarationRegion": "河北省蔚县",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 29,
      "serialNo": "04-1754",
      "name": "段建珺",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（和林格尔剪纸）",
      "subProject": "和林格尔剪纸",
      "province": "内蒙古自治区",
      "cityOrCounty": "和林格尔县",
      "declarationRegion": "内蒙古自治区和林格尔县",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 30,
      "serialNo": "04-1755",
      "name": "刘静兰",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（包头剪纸）",
      "subProject": "包头剪纸",
      "province": "内蒙古自治区",
      "cityOrCounty": "包头市",
      "declarationRegion": "内蒙古自治区包头市",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 31,
      "serialNo": "04-1756",
      "name": "关淑梅",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（新宾满族剪纸）",
      "subProject": "新宾满族剪纸",
      "province": "辽宁省",
      "cityOrCounty": "新宾满族自治县",
      "declarationRegion": "辽宁省新宾满族自治县",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 32,
      "serialNo": "04-1757",
      "name": "倪友芝",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（长白山满族剪纸）",
      "subProject": "长白山满族剪纸",
      "province": "吉林省",
      "cityOrCounty": "通化市",
      "declarationRegion": "吉林省通化市",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 33,
      "serialNo": "04-1758",
      "name": "奚小琴",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（上海剪纸）",
      "subProject": "上海剪纸",
      "province": "上海市",
      "cityOrCounty": "徐汇区",
      "declarationRegion": "上海市徐汇区",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 34,
      "serialNo": "04-1759",
      "name": "程兴红",
      "gender": "男",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（阜阳剪纸）",
      "subProject": "阜阳剪纸",
      "province": "安徽省",
      "cityOrCounty": "阜阳市",
      "declarationRegion": "安徽省阜阳市",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 35,
      "serialNo": "04-1760",
      "name": "王朋草",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（灵宝剪纸）",
      "subProject": "灵宝剪纸",
      "province": "河南省",
      "cityOrCounty": "灵宝市",
      "declarationRegion": "河南省灵宝市",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 36,
      "serialNo": "04-1761",
      "name": "管丽芳",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（孝感雕花剪纸）",
      "subProject": "孝感雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "孝感市孝南区",
      "declarationRegion": "湖北省孝感市孝南区",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 37,
      "serialNo": "04-1762",
      "name": "邵梅罕",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（傣族剪纸）",
      "subProject": "傣族剪纸",
      "province": "云南省",
      "cityOrCounty": "潞西市",
      "declarationRegion": "云南省潞西市",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 38,
      "serialNo": "04-1763",
      "name": "高凤莲",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（延川剪纸）",
      "subProject": "延川剪纸",
      "province": "陕西省",
      "cityOrCounty": "延川县",
      "declarationRegion": "陕西省延川县",
      "announcementYear": 2012,
      "batch": "第四批",
      "batchNo": 4,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 39,
      "serialNo": "05-2587",
      "name": "韩月琴",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（庄河剪纸）",
      "subProject": "庄河剪纸",
      "province": "辽宁省",
      "cityOrCounty": "庄河市",
      "declarationRegion": "辽宁省庄河市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 40,
      "serialNo": "05-2588",
      "name": "黄丽凤",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（泉州〔李尧宝〕刻纸）",
      "subProject": "泉州〔李尧宝〕刻纸",
      "province": "福建省",
      "cityOrCounty": "泉州市",
      "declarationRegion": "福建省泉州市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 41,
      "serialNo": "05-2589",
      "name": "王德荣",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（滨州民间剪纸）",
      "subProject": "滨州民间剪纸",
      "province": "山东省",
      "cityOrCounty": "滨州市",
      "declarationRegion": "山东省滨州市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 42,
      "serialNo": "05-2590",
      "name": "栾淑娟",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（烟台剪纸）",
      "subProject": "烟台剪纸",
      "province": "山东省",
      "cityOrCounty": "烟台市",
      "declarationRegion": "山东省烟台市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 43,
      "serialNo": "05-2591",
      "name": "李爱荣",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（辉县剪纸）",
      "subProject": "辉县剪纸",
      "province": "河南省",
      "cityOrCounty": "辉县市",
      "declarationRegion": "河南省辉县市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 44,
      "serialNo": "05-2592",
      "name": "姜文英",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（苗族剪纸）",
      "subProject": "苗族剪纸",
      "province": "贵州省",
      "cityOrCounty": "剑河县",
      "declarationRegion": "贵州省剑河县",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 45,
      "serialNo": "05-2593",
      "name": "田彦兰",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（回族剪纸）",
      "subProject": "回族剪纸",
      "province": "宁夏回族自治区",
      "cityOrCounty": "未采集",
      "declarationRegion": "宁夏回族自治区",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 46,
      "serialNo": "05-2594",
      "name": "伏兆娥",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（回族剪纸）",
      "subProject": "回族剪纸",
      "province": "宁夏回族自治区",
      "cityOrCounty": "未采集",
      "declarationRegion": "宁夏回族自治区",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 47,
      "serialNo": "05-2595",
      "name": "郑蝴蝶",
      "gender": "女",
      "ethnicity": "未采集",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（包头剪纸）",
      "subProject": "包头剪纸",
      "province": "内蒙古自治区",
      "cityOrCounty": "包头市",
      "declarationRegion": "内蒙古自治区包头市",
      "announcementYear": 2018,
      "batch": "第五批",
      "batchNo": 5,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://www.ihchina.cn/representative ; https://zh.wikipedia.org/wiki/国家级非物质文化遗产代表性项目代表性传承人列表"
    },
    {
      "id": 48,
      "serialNo": "06-0498",
      "name": "付清超（傅清超）",
      "gender": "女",
      "ethnicity": "满族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（海伦剪纸）",
      "subProject": "海伦剪纸",
      "province": "黑龙江省",
      "cityOrCounty": "绥化市海伦市",
      "declarationRegion": "黑龙江省绥化市海伦市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 49,
      "serialNo": "06-0499",
      "name": "廉正义",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（卢氏剪纸）",
      "subProject": "卢氏剪纸",
      "province": "河南省",
      "cityOrCounty": "卢氏县",
      "declarationRegion": "河南省卢氏县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 50,
      "serialNo": "06-0500",
      "name": "韦帮粉（韦邦粉）",
      "gender": "女",
      "ethnicity": "水族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（水族剪纸）",
      "subProject": "水族剪纸",
      "province": "贵州省",
      "cityOrCounty": "黔南布依族苗族自治州",
      "declarationRegion": "贵州省黔南布依族苗族自治州",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 51,
      "serialNo": "06-0501",
      "name": "何爱叶",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（旬邑彩贴剪纸）",
      "subProject": "旬邑彩贴剪纸",
      "province": "陕西省",
      "cityOrCounty": "旬邑县",
      "declarationRegion": "陕西省旬邑县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 52,
      "serialNo": "06-0502",
      "name": "张多堂",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（广灵染色剪纸）",
      "subProject": "广灵染色剪纸",
      "province": "山西省",
      "cityOrCounty": "广灵县",
      "declarationRegion": "山西省广灵县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 53,
      "serialNo": "06-0503",
      "name": "刘吉英",
      "gender": "女",
      "ethnicity": "满族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（岫岩满族剪纸）",
      "subProject": "岫岩满族剪纸",
      "province": "辽宁省",
      "cityOrCounty": "岫岩满族自治县",
      "declarationRegion": "辽宁省岫岩满族自治县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 54,
      "serialNo": "06-0504",
      "name": "向亮晶",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（梅山剪纸）",
      "subProject": "梅山剪纸",
      "province": "湖南省",
      "cityOrCounty": "益阳市安化县",
      "declarationRegion": "湖南省益阳市安化县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 55,
      "serialNo": "06-0505",
      "name": "刘洁琼",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（延川剪纸）",
      "subProject": "延川剪纸",
      "province": "陕西省",
      "cityOrCounty": "延川县",
      "declarationRegion": "陕西省延川县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 56,
      "serialNo": "06-0506",
      "name": "高少萍",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（漳浦剪纸）",
      "subProject": "漳浦剪纸",
      "province": "福建省",
      "cityOrCounty": "漳浦县",
      "declarationRegion": "福建省漳浦县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 57,
      "serialNo": "06-0507",
      "name": "石俊凤",
      "gender": "女",
      "ethnicity": "满族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（丰宁满族剪纸）",
      "subProject": "丰宁满族剪纸",
      "province": "河北省",
      "cityOrCounty": "丰宁满族自治县",
      "declarationRegion": "河北省丰宁满族自治县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 58,
      "serialNo": "06-0508",
      "name": "周冬梅",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（浦城剪纸）",
      "subProject": "浦城剪纸",
      "province": "福建省",
      "cityOrCounty": "浦城县",
      "declarationRegion": "福建省浦城县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 59,
      "serialNo": "06-0509",
      "name": "齐秀花",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（高密剪纸）",
      "subProject": "高密剪纸",
      "province": "山东省",
      "cityOrCounty": "高密市",
      "declarationRegion": "山东省高密市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 60,
      "serialNo": "06-0510",
      "name": "刘伟",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（会宁剪纸）",
      "subProject": "会宁剪纸",
      "province": "甘肃省",
      "cityOrCounty": "会宁县",
      "declarationRegion": "甘肃省会宁县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 61,
      "serialNo": "06-0511",
      "name": "吕慧",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（静乐剪纸）",
      "subProject": "静乐剪纸",
      "province": "山西省",
      "cityOrCounty": "静乐县",
      "declarationRegion": "山西省静乐县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 62,
      "serialNo": "06-0512",
      "name": "王银凤",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（太原剪纸）",
      "subProject": "太原剪纸",
      "province": "山西省",
      "cityOrCounty": "太原市",
      "declarationRegion": "山西省太原市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 63,
      "serialNo": "06-0513",
      "name": "刘莲花",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（桐庐剪纸）",
      "subProject": "桐庐剪纸",
      "province": "浙江省",
      "cityOrCounty": "桐庐县",
      "declarationRegion": "浙江省桐庐县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 64,
      "serialNo": "06-0514",
      "name": "卢发良",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（乐清细纹刻纸）",
      "subProject": "乐清细纹刻纸",
      "province": "浙江省",
      "cityOrCounty": "乐清市",
      "declarationRegion": "浙江省乐清市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 65,
      "serialNo": "06-0515",
      "name": "池福新",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（孝感雕花剪纸）",
      "subProject": "孝感雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "孝感市孝南区",
      "declarationRegion": "湖北省孝感市孝南区",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 66,
      "serialNo": "06-0516",
      "name": "马又甫",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（仙桃雕花剪纸）",
      "subProject": "仙桃雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "仙桃市",
      "declarationRegion": "湖北省仙桃市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 67,
      "serialNo": "06-0517",
      "name": "夏祖康",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（鄂州雕花剪纸）",
      "subProject": "鄂州雕花剪纸",
      "province": "湖北省",
      "cityOrCounty": "鄂州市",
      "declarationRegion": "湖北省鄂州市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 68,
      "serialNo": "06-0518",
      "name": "杨桂军",
      "gender": "男",
      "ethnicity": "苗族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（踏虎凿花）",
      "subProject": "踏虎凿花",
      "province": "湖南省",
      "cityOrCounty": "泸溪县",
      "declarationRegion": "湖南省泸溪县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 69,
      "serialNo": "06-0519",
      "name": "饶宝莲",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "cityOrCounty": "佛山市",
      "declarationRegion": "广东省佛山市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 70,
      "serialNo": "06-0520",
      "name": "张湘明",
      "gender": "男",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "cityOrCounty": "潮州市",
      "declarationRegion": "广东省潮州市",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    },
    {
      "id": 71,
      "serialNo": "06-0521",
      "name": "王西安",
      "gender": "女",
      "ethnicity": "汉族",
      "category": "传统美术",
      "projectCode": "Ⅶ-16",
      "projectName": "剪纸（安塞剪纸）",
      "subProject": "安塞剪纸",
      "province": "陕西省",
      "cityOrCounty": "安塞县",
      "declarationRegion": "陕西省安塞县",
      "announcementYear": 2025,
      "batch": "第六批",
      "batchNo": 6,
      "birthDate": "未采集",
      "birthYear": "未采集",
      "ageGroup": "未采集",
      "sourceUrl": "https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/t20250314_958832.html ; https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202503/P020250317613063197509.docx"
    }
  ],
  "summary": {
    "total": 71,
    "gender": [
      {
        "name": "女",
        "value": 45
      },
      {
        "name": "男",
        "value": 26
      }
    ],
    "batch": [
      {
        "batchNo": 1,
        "batch": "第一批",
        "year": 2007,
        "count": 11
      },
      {
        "batchNo": 3,
        "batch": "第三批",
        "year": 2009,
        "count": 15
      },
      {
        "batchNo": 4,
        "batch": "第四批",
        "year": 2012,
        "count": 12
      },
      {
        "batchNo": 5,
        "batch": "第五批",
        "year": 2018,
        "count": 9
      },
      {
        "batchNo": 6,
        "batch": "第六批",
        "year": 2025,
        "count": 24
      }
    ],
    "province": [
      {
        "province": "湖北省",
        "count": 6
      },
      {
        "province": "陕西省",
        "count": 6
      },
      {
        "province": "山东省",
        "count": 5
      },
      {
        "province": "河北省",
        "count": 5
      },
      {
        "province": "浙江省",
        "count": 5
      },
      {
        "province": "福建省",
        "count": 5
      },
      {
        "province": "辽宁省",
        "count": 5
      },
      {
        "province": "山西省",
        "count": 4
      },
      {
        "province": "江苏省",
        "count": 4
      },
      {
        "province": "河南省",
        "count": 4
      },
      {
        "province": "内蒙古自治区",
        "count": 3
      },
      {
        "province": "广东省",
        "count": 3
      },
      {
        "province": "湖南省",
        "count": 3
      },
      {
        "province": "云南省",
        "count": 2
      },
      {
        "province": "宁夏回族自治区",
        "count": 2
      },
      {
        "province": "贵州省",
        "count": 2
      },
      {
        "province": "黑龙江省",
        "count": 2
      },
      {
        "province": "上海市",
        "count": 1
      },
      {
        "province": "吉林省",
        "count": 1
      },
      {
        "province": "安徽省",
        "count": 1
      },
      {
        "province": "江西省",
        "count": 1
      },
      {
        "province": "甘肃省",
        "count": 1
      }
    ],
    "projectTop": [
      {
        "project": "乐清细纹刻纸",
        "count": 3
      },
      {
        "project": "安塞剪纸",
        "count": 3
      },
      {
        "project": "广东剪纸",
        "count": 3
      },
      {
        "project": "蔚县剪纸",
        "count": 3
      },
      {
        "project": "丰宁满族剪纸",
        "count": 2
      },
      {
        "project": "仙桃雕花剪纸",
        "count": 2
      },
      {
        "project": "傣族剪纸",
        "count": 2
      },
      {
        "project": "包头剪纸",
        "count": 2
      },
      {
        "project": "医巫闾山满族剪纸",
        "count": 2
      },
      {
        "project": "卢氏剪纸",
        "count": 2
      },
      {
        "project": "回族剪纸",
        "count": 2
      },
      {
        "project": "孝感雕花剪纸",
        "count": 2
      }
    ],
    "ageNote": "出生年份/年龄段字段未在本轮批量清洗中系统补齐，因此本图表不制作年龄结构图，避免不可靠推断。"
  }
};

  const records = inheritorPayload.records;
  const summary = inheritorPayload.summary;

  const genderPieEl = document.getElementById("genderPieChart");
  const batchBarEl = document.getElementById("batchBarChart");
  const provinceRankEl = document.getElementById("provinceRankChart");
  const projectRankEl = document.getElementById("projectRankChart");
  const listEl = document.getElementById("inheritorList");
  const resultInfoEl = document.getElementById("resultInfo");

  const genderFilter = document.getElementById("genderFilter");
  const batchFilter = document.getElementById("batchFilter");
  const provinceFilter = document.getElementById("provinceFilter");
  const keywordFilter = document.getElementById("keywordFilter");
  const resetBtn = document.getElementById("resetFilterBtn");

  if (typeof echarts === "undefined") {
    console.error("ECharts 未成功加载，请检查 ./libs/echarts.min.js 路径。");
    return;
  }

  document.getElementById("kpiTotal").textContent = summary.total;
  document.getElementById("kpiFemale").textContent = summary.gender.find((item) => item.name === "女")?.value || 0;
  document.getElementById("kpiMale").textContent = summary.gender.find((item) => item.name === "男")?.value || 0;
  document.getElementById("kpiProvince").textContent = summary.province.length;

  const genderChart = echarts.init(genderPieEl);
  const batchChart = echarts.init(batchBarEl);
  const provinceChart = echarts.init(provinceRankEl);
  const projectChart = echarts.init(projectRankEl);

  function renderGenderChart() {
    genderChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        formatter: "{b}：{c} 人（{d}%）"
      },
      legend: {
        bottom: 0,
        left: "center",
        textStyle: { color: "#6b5b52" }
      },
      series: [
        {
          name: "性别结构",
          type: "pie",
          radius: ["48%", "72%"],
          center: ["50%", "46%"],
          avoidLabelOverlap: true,
          itemStyle: {
            borderRadius: 8,
            borderColor: "#fffdf9",
            borderWidth: 3
          },
          label: {
            formatter: "{b}\n{c} 人",
            color: "#3b312c",
            fontWeight: "bold"
          },
          data: summary.gender
        }
      ]
    });
  }

  function renderBatchChart() {
    batchChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: function (params) {
          const p = params[0];
          const item = summary.batch[p.dataIndex];
          return `
            <div style="line-height:1.8;">
              <strong style="color:#8c1f28;">${item.year} · ${item.batch}</strong><br/>
              传承人数量：<strong>${item.count}</strong> 人
            </div>
          `;
        }
      },
      grid: {
        left: 48,
        right: 24,
        top: 36,
        bottom: 42
      },
      xAxis: {
        type: "category",
        data: summary.batch.map((item) => `${item.year}\n${item.batch}`),
        axisLabel: { color: "#4d4038", fontWeight: "bold" },
        axisLine: { lineStyle: { color: "rgba(107,91,82,0.42)" } }
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLabel: { color: "#6b5b52", formatter: "{value} 人" },
        splitLine: { lineStyle: { color: "rgba(107,91,82,0.12)" } }
      },
      series: [
        {
          name: "传承人数量",
          type: "bar",
          barWidth: 40,
          data: summary.batch.map((item) => item.count),
          label: {
            show: true,
            position: "top",
            color: "#8c1f28",
            fontWeight: "bold"
          },
          itemStyle: {
            borderRadius: [12, 12, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#8c1f28" },
              { offset: 1, color: "#d66a5a" }
            ])
          }
        }
      ]
    });
  }

  function renderProvinceChart() {
    const data = summary.province;
    provinceChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: "{b}：{c} 人"
      },
      grid: {
        left: 78,
        right: 40,
        top: 28,
        bottom: 28
      },
      xAxis: {
        type: "value",
        minInterval: 1,
        axisLabel: { color: "#6b5b52" },
        splitLine: { lineStyle: { color: "rgba(107,91,82,0.12)" } }
      },
      yAxis: {
        type: "category",
        inverse: true,
        data: data.map((item) => item.province.replace("省", "").replace("市", "").replace("自治区", "")),
        axisLabel: { color: "#3b312c" },
        axisTick: { show: false },
        axisLine: { show: false }
      },
      series: [
        {
          name: "传承人数量",
          type: "bar",
          data: data.map((item) => item.count),
          barWidth: 14,
          label: {
            show: true,
            position: "right",
            color: "#8c1f28",
            fontWeight: "bold"
          },
          itemStyle: {
            borderRadius: [0, 8, 8, 0],
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: "#8c1f28" },
              { offset: 1, color: "#d66a5a" }
            ])
          }
        }
      ]
    });
  }

  function renderProjectChart() {
    const data = summary.projectTop;
    projectChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: "{b}：{c} 人"
      },
      grid: {
        left: 110,
        right: 40,
        top: 28,
        bottom: 28
      },
      xAxis: {
        type: "value",
        minInterval: 1,
        axisLabel: { color: "#6b5b52" },
        splitLine: { lineStyle: { color: "rgba(107,91,82,0.12)" } }
      },
      yAxis: {
        type: "category",
        inverse: true,
        data: data.map((item) => item.project),
        axisLabel: { color: "#3b312c", width: 96, overflow: "truncate" },
        axisTick: { show: false },
        axisLine: { show: false }
      },
      series: [
        {
          name: "关联传承人",
          type: "bar",
          data: data.map((item) => item.count),
          barWidth: 16,
          label: {
            show: true,
            position: "right",
            color: "#8c1f28",
            fontWeight: "bold"
          },
          itemStyle: {
            borderRadius: [0, 8, 8, 0],
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: "#c9a14a" },
              { offset: 1, color: "#d66a5a" }
            ])
          }
        }
      ]
    });
  }

  function uniqueSorted(key) {
    return [...new Set(records.map((item) => item[key]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), "zh-CN"));
  }

  function fillSelect(selectEl, values) {
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      selectEl.appendChild(option);
    });
  }

  function initFilters() {
    fillSelect(genderFilter, uniqueSorted("gender"));
    fillSelect(batchFilter, uniqueSorted("batch"));
    fillSelect(provinceFilter, uniqueSorted("province"));
  }

  function cardTemplate(item) {
    return `
      <article class="inheritor-card">
        <h3>
          ${item.name}
          <span class="gender-badge">${item.gender}</span>
        </h3>
        <div class="inheritor-meta">
          <span><strong>所属项目：</strong>${item.subProject}</span>
          <span><strong>申报地区：</strong>${item.declarationRegion}</span>
          <span><strong>公布批次：</strong>${item.announcementYear} · ${item.batch}</span>
          <span><strong>民族：</strong>${item.ethnicity}</span>
        </div>
        <span class="project-badge">${item.projectCode} · ${item.category}</span>
      </article>
    `;
  }

  function applyFilters() {
    const gender = genderFilter.value;
    const batch = batchFilter.value;
    const province = provinceFilter.value;
    const keyword = keywordFilter.value.trim();

    const filtered = records.filter((item) => {
      const matchGender = gender === "全部" || item.gender === gender;
      const matchBatch = batch === "全部" || item.batch === batch;
      const matchProvince = province === "全部" || item.province === province;
      const text = `${item.name} ${item.subProject} ${item.projectName} ${item.declarationRegion} ${item.province} ${item.cityOrCounty}`;
      const matchKeyword = keyword === "" || text.includes(keyword);
      return matchGender && matchBatch && matchProvince && matchKeyword;
    });

    resultInfoEl.textContent = `当前显示 ${filtered.length} 位传承人`;
    listEl.innerHTML = filtered.map(cardTemplate).join("");
  }

  initFilters();
  renderGenderChart();
  renderBatchChart();
  renderProvinceChart();
  renderProjectChart();
  applyFilters();

  [genderFilter, batchFilter, provinceFilter].forEach((el) => {
    el.addEventListener("change", applyFilters);
  });

  keywordFilter.addEventListener("input", applyFilters);

  resetBtn.addEventListener("click", function () {
    genderFilter.value = "全部";
    batchFilter.value = "全部";
    provinceFilter.value = "全部";
    keywordFilter.value = "";
    applyFilters();
  });

  window.addEventListener("resize", function () {
    genderChart.resize();
    batchChart.resize();
    provinceChart.resize();
    projectChart.resize();
  });
})();
