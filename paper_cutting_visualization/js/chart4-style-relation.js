/**
 * 图表4：南北剪纸风格对比与流派关系图
 * 形式：风格数量对比 + 地域风格矩阵 + 节点关系图 + 项目列表
 *
 * 使用前确认：
 * 1. index.html 中已先引入 ./libs/echarts.min.js
 * 2. 页面中存在对应图表容器
 */

(function () {
  const stylePayload = {
  "records": [
    {
      "id": 1,
      "projectFullName": "剪纸（蔚县剪纸）",
      "subProject": "蔚县剪纸",
      "province": "河北省",
      "declarationRegion": "河北省蔚县",
      "regionGroup": "北方",
      "styleGroup": "彩色点染型",
      "visualFeature": "构图饱满、色彩浓艳、对比强烈、装饰性强",
      "motifTags": "戏曲人物/脸谱/花鸟鱼虫/生肖/吉祥纹样",
      "techniqueTags": "刻纸为主；点染/套色/分色；阴刻与阳刻结合",
      "colorFeature": "大红、玫红、黄、绿、蓝等高饱和点染色",
      "relationshipTags": "彩色剪纸,点染工艺,年画感",
      "graphNodes": "中国剪纸|北方|彩色点染型|蔚县剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13924.html",
      "displayName": "蔚县剪纸"
    },
    {
      "id": 2,
      "projectFullName": "剪纸（丰宁满族剪纸）",
      "subProject": "丰宁满族剪纸",
      "province": "河北省",
      "declarationRegion": "河北省丰宁满族自治县",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|丰宁满族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13925.html",
      "displayName": "丰宁满族剪纸"
    },
    {
      "id": 3,
      "projectFullName": "剪纸（中阳剪纸）",
      "subProject": "中阳剪纸",
      "province": "山西省",
      "declarationRegion": "山西省中阳县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|中阳剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13926.html",
      "displayName": "中阳剪纸"
    },
    {
      "id": 4,
      "projectFullName": "剪纸（医巫闾山满族剪纸）",
      "subProject": "医巫闾山满族剪纸",
      "province": "辽宁省",
      "declarationRegion": "辽宁省锦州市",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|医巫闾山满族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13927.html",
      "displayName": "医巫闾山满族剪纸"
    },
    {
      "id": 5,
      "projectFullName": "剪纸（扬州剪纸）",
      "subProject": "扬州剪纸",
      "province": "江苏省",
      "declarationRegion": "江苏省扬州市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|扬州剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13928.html",
      "displayName": "扬州剪纸"
    },
    {
      "id": 6,
      "projectFullName": "剪纸（乐清细纹刻纸）",
      "subProject": "乐清细纹刻纸",
      "province": "浙江省",
      "declarationRegion": "浙江省乐清市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|乐清细纹刻纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13929.html",
      "displayName": "乐清细纹刻纸"
    },
    {
      "id": 7,
      "projectFullName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "declarationRegion": "广东省汕头市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|广东剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13930.html",
      "displayName": "广东剪纸（汕头市）"
    },
    {
      "id": 8,
      "projectFullName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "declarationRegion": "广东省佛山市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|广东剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13931.html",
      "displayName": "广东剪纸（佛山市）"
    },
    {
      "id": 9,
      "projectFullName": "剪纸（广东剪纸）",
      "subProject": "广东剪纸",
      "province": "广东省",
      "declarationRegion": "广东省潮州市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|广东剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13932.html",
      "displayName": "广东剪纸（潮州市）"
    },
    {
      "id": 10,
      "projectFullName": "剪纸（傣族剪纸）",
      "subProject": "傣族剪纸",
      "province": "云南省",
      "declarationRegion": "云南省潞西市",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|傣族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13933.html",
      "displayName": "傣族剪纸"
    },
    {
      "id": 11,
      "projectFullName": "剪纸（安塞剪纸）",
      "subProject": "安塞剪纸",
      "province": "陕西省",
      "declarationRegion": "陕西省安塞县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|安塞剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13934.html",
      "displayName": "安塞剪纸"
    },
    {
      "id": 12,
      "projectFullName": "剪纸（广灵染色剪纸）",
      "subProject": "广灵染色剪纸",
      "province": "山西省",
      "declarationRegion": "山西省广灵县",
      "regionGroup": "北方",
      "styleGroup": "彩色点染型",
      "visualFeature": "构图饱满、色彩浓艳、对比强烈、装饰性强",
      "motifTags": "戏曲人物/脸谱/花鸟鱼虫/生肖/吉祥纹样",
      "techniqueTags": "刻纸为主；点染/套色/分色；阴刻与阳刻结合",
      "colorFeature": "大红、玫红、黄、绿、蓝等高饱和点染色",
      "relationshipTags": "彩色剪纸,点染工艺,年画感",
      "graphNodes": "中国剪纸|北方|彩色点染型|广灵染色剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13935.html",
      "displayName": "广灵染色剪纸"
    },
    {
      "id": 13,
      "projectFullName": "剪纸（和林格尔剪纸）",
      "subProject": "和林格尔剪纸",
      "province": "内蒙古自治区",
      "declarationRegion": "内蒙古自治区和林格尔县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|和林格尔剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13936.html",
      "displayName": "和林格尔剪纸"
    },
    {
      "id": 14,
      "projectFullName": "剪纸（庄河剪纸）",
      "subProject": "庄河剪纸",
      "province": "辽宁省",
      "declarationRegion": "辽宁省庄河市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|庄河剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13937.html",
      "displayName": "庄河剪纸"
    },
    {
      "id": 15,
      "projectFullName": "剪纸（岫岩满族剪纸）",
      "subProject": "岫岩满族剪纸",
      "province": "辽宁省",
      "declarationRegion": "辽宁省岫岩满族自治县",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|岫岩满族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13938.html",
      "displayName": "岫岩满族剪纸"
    },
    {
      "id": 16,
      "projectFullName": "剪纸（新宾满族剪纸）",
      "subProject": "新宾满族剪纸",
      "province": "辽宁省",
      "declarationRegion": "辽宁省新宾满族自治县",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|新宾满族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13939.html",
      "displayName": "新宾满族剪纸"
    },
    {
      "id": 17,
      "projectFullName": "剪纸（建平剪纸）",
      "subProject": "建平剪纸",
      "province": "辽宁省",
      "declarationRegion": "辽宁省建平县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|建平剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13940.html",
      "displayName": "建平剪纸"
    },
    {
      "id": 18,
      "projectFullName": "剪纸（长白山满族剪纸）",
      "subProject": "长白山满族剪纸",
      "province": "吉林省",
      "declarationRegion": "吉林省通化市",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|长白山满族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13941.html",
      "displayName": "长白山满族剪纸"
    },
    {
      "id": 19,
      "projectFullName": "剪纸（方正剪纸）",
      "subProject": "方正剪纸",
      "province": "黑龙江省",
      "declarationRegion": "黑龙江省方正县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|方正剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13942.html",
      "displayName": "方正剪纸"
    },
    {
      "id": 20,
      "projectFullName": "剪纸（上海剪纸）",
      "subProject": "上海剪纸",
      "province": "上海市",
      "declarationRegion": "上海市徐汇区",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|上海剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13943.html",
      "displayName": "上海剪纸"
    },
    {
      "id": 21,
      "projectFullName": "剪纸（南京剪纸）",
      "subProject": "南京剪纸",
      "province": "江苏省",
      "declarationRegion": "江苏省南京市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|南京剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13944.html",
      "displayName": "南京剪纸"
    },
    {
      "id": 22,
      "projectFullName": "剪纸（徐州剪纸）",
      "subProject": "徐州剪纸",
      "province": "江苏省",
      "declarationRegion": "江苏省徐州市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|徐州剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13945.html",
      "displayName": "徐州剪纸"
    },
    {
      "id": 23,
      "projectFullName": "剪纸（金坛刻纸）",
      "subProject": "金坛刻纸",
      "province": "江苏省",
      "declarationRegion": "江苏省金坛市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|金坛刻纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13946.html",
      "displayName": "金坛刻纸"
    },
    {
      "id": 24,
      "projectFullName": "剪纸（浦江剪纸）",
      "subProject": "浦江剪纸",
      "province": "浙江省",
      "declarationRegion": "浙江省浦江县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|浦江剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13947.html",
      "displayName": "浦江剪纸"
    },
    {
      "id": 25,
      "projectFullName": "剪纸（阜阳剪纸）",
      "subProject": "阜阳剪纸",
      "province": "安徽省",
      "declarationRegion": "安徽省阜阳市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|阜阳剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13948.html",
      "displayName": "阜阳剪纸"
    },
    {
      "id": 26,
      "projectFullName": "剪纸（泉州（李尧宝）刻纸）",
      "subProject": "泉州（李尧宝）刻纸",
      "province": "福建省",
      "declarationRegion": "福建省泉州市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|泉州（李尧宝）刻纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13949.html",
      "displayName": "泉州（李尧宝）刻纸"
    },
    {
      "id": 27,
      "projectFullName": "剪纸（漳浦剪纸）",
      "subProject": "漳浦剪纸",
      "province": "福建省",
      "declarationRegion": "福建省漳浦县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|漳浦剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13950.html",
      "displayName": "漳浦剪纸"
    },
    {
      "id": 28,
      "projectFullName": "剪纸（柘荣剪纸）",
      "subProject": "柘荣剪纸",
      "province": "福建省",
      "declarationRegion": "福建省柘荣县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|柘荣剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13951.html",
      "displayName": "柘荣剪纸"
    },
    {
      "id": 29,
      "projectFullName": "剪纸（瑞昌剪纸）",
      "subProject": "瑞昌剪纸",
      "province": "江西省",
      "declarationRegion": "江西省瑞昌市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|瑞昌剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13952.html",
      "displayName": "瑞昌剪纸"
    },
    {
      "id": 30,
      "projectFullName": "剪纸（烟台剪纸）",
      "subProject": "烟台剪纸",
      "province": "山东省",
      "declarationRegion": "山东省烟台市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|烟台剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13953.html",
      "displayName": "烟台剪纸"
    },
    {
      "id": 31,
      "projectFullName": "剪纸（高密剪纸）",
      "subProject": "高密剪纸",
      "province": "山东省",
      "declarationRegion": "山东省高密市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|高密剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13954.html",
      "displayName": "高密剪纸"
    },
    {
      "id": 32,
      "projectFullName": "剪纸（莒县过门笺）",
      "subProject": "莒县过门笺",
      "province": "山东省",
      "declarationRegion": "山东省莒县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|莒县过门笺",
      "sourceUrl": "https://www.ihchina.cn/project_details/13955.html",
      "displayName": "莒县过门笺"
    },
    {
      "id": 33,
      "projectFullName": "剪纸（滨州民间剪纸）",
      "subProject": "滨州民间剪纸",
      "province": "山东省",
      "declarationRegion": "山东省滨州市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|滨州民间剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13956.html",
      "displayName": "滨州民间剪纸"
    },
    {
      "id": 34,
      "projectFullName": "剪纸（辉县剪纸）",
      "subProject": "辉县剪纸",
      "province": "河南省",
      "declarationRegion": "河南省辉县市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|辉县剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13957.html",
      "displayName": "辉县剪纸"
    },
    {
      "id": 35,
      "projectFullName": "剪纸（卢氏剪纸）",
      "subProject": "卢氏剪纸",
      "province": "河南省",
      "declarationRegion": "河南省卢氏县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|卢氏剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13958.html",
      "displayName": "卢氏剪纸"
    },
    {
      "id": 36,
      "projectFullName": "剪纸（灵宝剪纸）",
      "subProject": "灵宝剪纸",
      "province": "河南省",
      "declarationRegion": "河南省灵宝市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|灵宝剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13959.html",
      "displayName": "灵宝剪纸"
    },
    {
      "id": 37,
      "projectFullName": "剪纸（鄂州雕花剪纸）",
      "subProject": "鄂州雕花剪纸",
      "province": "湖北省",
      "declarationRegion": "湖北省鄂州市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|鄂州雕花剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13960.html",
      "displayName": "鄂州雕花剪纸"
    },
    {
      "id": 38,
      "projectFullName": "剪纸（孝感雕花剪纸）",
      "subProject": "孝感雕花剪纸",
      "province": "湖北省",
      "declarationRegion": "湖北省孝感市孝南区",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|孝感雕花剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13961.html",
      "displayName": "孝感雕花剪纸"
    },
    {
      "id": 39,
      "projectFullName": "剪纸（仙桃雕花剪纸）",
      "subProject": "仙桃雕花剪纸",
      "province": "湖北省",
      "declarationRegion": "湖北省仙桃市",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|仙桃雕花剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13962.html",
      "displayName": "仙桃雕花剪纸"
    },
    {
      "id": 40,
      "projectFullName": "剪纸（踏虎凿花）",
      "subProject": "踏虎凿花",
      "province": "湖南省",
      "declarationRegion": "湖南省泸溪县",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|踏虎凿花",
      "sourceUrl": "https://www.ihchina.cn/project_details/13963.html",
      "displayName": "踏虎凿花"
    },
    {
      "id": 41,
      "projectFullName": "剪纸（苗族剪纸）",
      "subProject": "苗族剪纸",
      "province": "贵州省",
      "declarationRegion": "贵州省剑河县",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|苗族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13964.html",
      "displayName": "苗族剪纸"
    },
    {
      "id": 42,
      "projectFullName": "剪纸（庆阳剪纸）",
      "subProject": "庆阳剪纸",
      "province": "甘肃省",
      "declarationRegion": "甘肃省镇原县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|庆阳剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13965.html",
      "displayName": "庆阳剪纸"
    },
    {
      "id": 43,
      "projectFullName": "剪纸（包头剪纸）",
      "subProject": "包头剪纸",
      "province": "内蒙古自治区",
      "declarationRegion": "内蒙古自治区包头市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|包头剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13966.html",
      "displayName": "包头剪纸"
    },
    {
      "id": 44,
      "projectFullName": "剪纸（新干剪纸）",
      "subProject": "新干剪纸",
      "province": "江西省",
      "declarationRegion": "江西省新干县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|新干剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13967.html",
      "displayName": "新干剪纸"
    },
    {
      "id": 45,
      "projectFullName": "剪纸（旬邑彩贴剪纸）",
      "subProject": "旬邑彩贴剪纸",
      "province": "陕西省",
      "declarationRegion": "陕西省旬邑县",
      "regionGroup": "北方",
      "styleGroup": "彩色点染型",
      "visualFeature": "构图饱满、色彩浓艳、对比强烈、装饰性强",
      "motifTags": "戏曲人物/脸谱/花鸟鱼虫/生肖/吉祥纹样",
      "techniqueTags": "刻纸为主；点染/套色/分色；阴刻与阳刻结合",
      "colorFeature": "大红、玫红、黄、绿、蓝等高饱和点染色",
      "relationshipTags": "彩色剪纸,点染工艺,年画感",
      "graphNodes": "中国剪纸|北方|彩色点染型|旬邑彩贴剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13968.html",
      "displayName": "旬邑彩贴剪纸"
    },
    {
      "id": 46,
      "projectFullName": "剪纸（延川剪纸）",
      "subProject": "延川剪纸",
      "province": "陕西省",
      "declarationRegion": "陕西省延川县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|延川剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13969.html",
      "displayName": "延川剪纸"
    },
    {
      "id": 47,
      "projectFullName": "剪纸（会宁剪纸）",
      "subProject": "会宁剪纸",
      "province": "甘肃省",
      "declarationRegion": "甘肃省会宁县",
      "regionGroup": "北方",
      "styleGroup": "彩色点染型",
      "visualFeature": "构图饱满、色彩浓艳、对比强烈、装饰性强",
      "motifTags": "戏曲人物/脸谱/花鸟鱼虫/生肖/吉祥纹样",
      "techniqueTags": "刻纸为主；点染/套色/分色；阴刻与阳刻结合",
      "colorFeature": "大红、玫红、黄、绿、蓝等高饱和点染色",
      "relationshipTags": "彩色剪纸,点染工艺,年画感",
      "graphNodes": "中国剪纸|北方|彩色点染型|会宁剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13970.html",
      "displayName": "会宁剪纸"
    },
    {
      "id": 48,
      "projectFullName": "剪纸（静乐剪纸）",
      "subProject": "静乐剪纸",
      "province": "山西省",
      "declarationRegion": "山西省静乐县",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|静乐剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13971.html",
      "displayName": "静乐剪纸"
    },
    {
      "id": 49,
      "projectFullName": "剪纸（桐庐剪纸）",
      "subProject": "桐庐剪纸",
      "province": "浙江省",
      "declarationRegion": "浙江省桐庐县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|桐庐剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13972.html",
      "displayName": "桐庐剪纸"
    },
    {
      "id": 50,
      "projectFullName": "剪纸（浦城剪纸）",
      "subProject": "浦城剪纸",
      "province": "福建省",
      "declarationRegion": "福建省浦城县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
      "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
      "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
      "colorFeature": "单色红纸或局部设色，强调线条与留白",
      "relationshipTags": "细纹刻纸,江南雅致,镂空结构",
      "graphNodes": "中国剪纸|南方|南方细腻型|浦城剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13973.html",
      "displayName": "浦城剪纸"
    },
    {
      "id": 51,
      "projectFullName": "剪纸（水族剪纸）",
      "subProject": "水族剪纸",
      "province": "贵州省",
      "declarationRegion": "贵州省黔南布依族苗族自治州",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|水族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13974.html",
      "displayName": "水族剪纸"
    },
    {
      "id": 52,
      "projectFullName": "剪纸（定西剪纸）",
      "subProject": "定西剪纸",
      "province": "甘肃省",
      "declarationRegion": "甘肃省定西市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|定西剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13975.html",
      "displayName": "定西剪纸"
    },
    {
      "id": 53,
      "projectFullName": "剪纸（回族剪纸）",
      "subProject": "回族剪纸",
      "province": "宁夏回族自治区",
      "declarationRegion": "宁夏回族自治区",
      "regionGroup": "民族地域",
      "styleGroup": "民族图腾型",
      "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
      "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
      "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
      "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
      "relationshipTags": "民族剪纸,图腾纹样,民俗叙事",
      "graphNodes": "中国剪纸|民族地域|民族图腾型|回族剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/13976.html",
      "displayName": "回族剪纸"
    },
    {
      "id": 54,
      "projectFullName": "剪纸（太原剪纸）",
      "subProject": "太原剪纸",
      "province": "山西省",
      "declarationRegion": "山西省太原市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|太原剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/23713.html",
      "displayName": "太原剪纸"
    },
    {
      "id": 55,
      "projectFullName": "剪纸（海伦剪纸）",
      "subProject": "海伦剪纸",
      "province": "黑龙江省",
      "declarationRegion": "黑龙江省绥化市海伦市",
      "regionGroup": "北方",
      "styleGroup": "北方民俗型",
      "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
      "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
      "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
      "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
      "relationshipTags": "北方窗花,民俗生活,节庆装饰",
      "graphNodes": "中国剪纸|北方|北方民俗型|海伦剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/23714.html",
      "displayName": "海伦剪纸"
    },
    {
      "id": 56,
      "projectFullName": "剪纸（梅山剪纸）",
      "subProject": "梅山剪纸",
      "province": "湖南省",
      "declarationRegion": "湖南省益阳市安化县",
      "regionGroup": "南方",
      "styleGroup": "南方细腻型",
      "visualFeature": "细腻秀雅、线条流畅、装饰性强",
      "motifTags": "花鸟鱼虫/人物/戏曲/地方生活",
      "techniqueTags": "阳刻、镂空、刺孔、细线处理",
      "colorFeature": "单色红纸或黑纸衬色，强调线条节奏",
      "relationshipTags": "南方剪纸,细腻线条,装饰审美",
      "graphNodes": "中国剪纸|南方|南方细腻型|梅山剪纸",
      "sourceUrl": "https://www.ihchina.cn/project_details/23715.html",
      "displayName": "梅山剪纸"
    }
  ],
  "summary": {
    "total": 56,
    "regionCounts": [
      {
        "name": "北方",
        "value": 24
      },
      {
        "name": "南方",
        "value": 22
      },
      {
        "name": "民族地域",
        "value": 10
      }
    ],
    "styleCounts": [
      {
        "name": "南方细腻型",
        "value": 22
      },
      {
        "name": "北方民俗型",
        "value": 20
      },
      {
        "name": "民族图腾型",
        "value": 10
      },
      {
        "name": "彩色点染型",
        "value": 4
      }
    ],
    "regionOrder": [
      "北方",
      "南方",
      "民族地域"
    ],
    "styleOrder": [
      "北方民俗型",
      "南方细腻型",
      "民族图腾型",
      "彩色点染型"
    ],
    "matrix": [
      [
        0,
        0,
        20
      ],
      [
        1,
        0,
        0
      ],
      [
        2,
        0,
        0
      ],
      [
        3,
        0,
        4
      ],
      [
        0,
        1,
        0
      ],
      [
        1,
        1,
        22
      ],
      [
        2,
        1,
        0
      ],
      [
        3,
        1,
        0
      ],
      [
        0,
        2,
        0
      ],
      [
        1,
        2,
        0
      ],
      [
        2,
        2,
        10
      ],
      [
        3,
        2,
        0
      ]
    ],
    "styleDescriptions": {
      "北方民俗型": {
        "count": 20,
        "regionGroups": [
          "北方"
        ],
        "examples": [
          "中阳剪纸",
          "安塞剪纸",
          "和林格尔剪纸",
          "庄河剪纸",
          "建平剪纸",
          "方正剪纸",
          "烟台剪纸",
          "高密剪纸"
        ],
        "visualFeature": "粗犷豪放、构图饱满、生活气息浓",
        "motifTags": "窗花/喜花/寿花/生肖/农事/节庆民俗",
        "techniqueTags": "折叠剪纸；阴阳刻；剪刻结合",
        "colorFeature": "以红色单色剪纸为主，部分地区兼具彩色表现",
        "relationshipTags": "北方窗花,民俗生活,节庆装饰"
      },
      "南方细腻型": {
        "count": 22,
        "regionGroups": [
          "南方"
        ],
        "examples": [
          "扬州剪纸",
          "乐清细纹刻纸",
          "广东剪纸",
          "广东剪纸",
          "广东剪纸",
          "上海剪纸",
          "南京剪纸",
          "徐州剪纸"
        ],
        "visualFeature": "线条纤细、构图雅致、装饰性与文人趣味较强",
        "motifTags": "花鸟鱼虫/戏曲人物/山水器物/吉祥纹样",
        "techniqueTags": "阳刻、镂空、细纹刻纸、线线相连",
        "colorFeature": "单色红纸或局部设色，强调线条与留白",
        "relationshipTags": "细纹刻纸,江南雅致,镂空结构"
      },
      "民族图腾型": {
        "count": 10,
        "regionGroups": [
          "民族地域"
        ],
        "examples": [
          "丰宁满族剪纸",
          "医巫闾山满族剪纸",
          "傣族剪纸",
          "岫岩满族剪纸",
          "新宾满族剪纸",
          "长白山满族剪纸",
          "踏虎凿花",
          "苗族剪纸"
        ],
        "visualFeature": "图腾叙事、民俗仪式感、地域神话与生活场景",
        "motifTags": "图腾/神话/鸟兽/祭祀/日常生活",
        "techniqueTags": "剪刻结合；阴阳刻；局部刺孔；符号化造型",
        "colorFeature": "以单色红/黑为主，部分地区结合染色或装饰色",
        "relationshipTags": "民族剪纸,图腾纹样,民俗叙事"
      },
      "彩色点染型": {
        "count": 4,
        "regionGroups": [
          "北方"
        ],
        "examples": [
          "蔚县剪纸",
          "广灵染色剪纸",
          "旬邑彩贴剪纸",
          "会宁剪纸"
        ],
        "visualFeature": "构图饱满、色彩浓艳、对比强烈、装饰性强",
        "motifTags": "戏曲人物/脸谱/花鸟鱼虫/生肖/吉祥纹样",
        "techniqueTags": "刻纸为主；点染/套色/分色；阴刻与阳刻结合",
        "colorFeature": "大红、玫红、黄、绿、蓝等高饱和点染色",
        "relationshipTags": "彩色剪纸,点染工艺,年画感"
      }
    },
    "graph": {
      "categories": [
        {
          "name": "主题"
        },
        {
          "name": "地域系统"
        },
        {
          "name": "风格类型"
        },
        {
          "name": "代表项目"
        }
      ],
      "nodes": [
        {
          "name": "中国剪纸",
          "category": 0,
          "symbolSize": 72,
          "value": 56
        },
        {
          "name": "北方",
          "category": 1,
          "symbolSize": 74.4,
          "value": 24
        },
        {
          "name": "南方",
          "category": 1,
          "symbolSize": 72.2,
          "value": 22
        },
        {
          "name": "民族地域",
          "category": 1,
          "symbolSize": 59.0,
          "value": 10
        },
        {
          "name": "南方细腻型",
          "category": 2,
          "symbolSize": 64.0,
          "value": 22
        },
        {
          "name": "北方民俗型",
          "category": 2,
          "symbolSize": 62.0,
          "value": 20
        },
        {
          "name": "民族图腾型",
          "category": 2,
          "symbolSize": 52.0,
          "value": 10
        },
        {
          "name": "彩色点染型",
          "category": 2,
          "symbolSize": 46.0,
          "value": 4
        },
        {
          "name": "蔚县剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "丰宁满族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "中阳剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "医巫闾山满族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "扬州剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "乐清细纹刻纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "广东剪纸（汕头市）",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "广东剪纸（佛山市）",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "广东剪纸（潮州市）",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "傣族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "安塞剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "广灵染色剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "和林格尔剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "庄河剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "岫岩满族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "新宾满族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "建平剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "长白山满族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "方正剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "上海剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "南京剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "徐州剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "金坛刻纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "浦江剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "阜阳剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "泉州（李尧宝）刻纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "漳浦剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "柘荣剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "瑞昌剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "烟台剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "高密剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "莒县过门笺",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "滨州民间剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "辉县剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "卢氏剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "灵宝剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "鄂州雕花剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "孝感雕花剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "仙桃雕花剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "踏虎凿花",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "苗族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "庆阳剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "包头剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "新干剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "旬邑彩贴剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "延川剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "会宁剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "静乐剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "桐庐剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "浦城剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "水族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "定西剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "回族剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "太原剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "海伦剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        },
        {
          "name": "梅山剪纸",
          "category": 3,
          "symbolSize": 18,
          "value": 1
        }
      ],
      "links": [
        {
          "source": "中国剪纸",
          "target": "北方",
          "value": 24
        },
        {
          "source": "中国剪纸",
          "target": "南方",
          "value": 22
        },
        {
          "source": "中国剪纸",
          "target": "民族地域",
          "value": 10
        },
        {
          "source": "北方",
          "target": "北方民俗型",
          "value": 20
        },
        {
          "source": "北方",
          "target": "彩色点染型",
          "value": 4
        },
        {
          "source": "南方",
          "target": "南方细腻型",
          "value": 22
        },
        {
          "source": "民族地域",
          "target": "民族图腾型",
          "value": 10
        },
        {
          "source": "彩色点染型",
          "target": "蔚县剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "丰宁满族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "中阳剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "医巫闾山满族剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "扬州剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "乐清细纹刻纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "广东剪纸（汕头市）",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "广东剪纸（佛山市）",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "广东剪纸（潮州市）",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "傣族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "安塞剪纸",
          "value": 1
        },
        {
          "source": "彩色点染型",
          "target": "广灵染色剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "和林格尔剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "庄河剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "岫岩满族剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "新宾满族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "建平剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "长白山满族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "方正剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "上海剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "南京剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "徐州剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "金坛刻纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "浦江剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "阜阳剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "泉州（李尧宝）刻纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "漳浦剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "柘荣剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "瑞昌剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "烟台剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "高密剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "莒县过门笺",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "滨州民间剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "辉县剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "卢氏剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "灵宝剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "鄂州雕花剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "孝感雕花剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "仙桃雕花剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "踏虎凿花",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "苗族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "庆阳剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "包头剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "新干剪纸",
          "value": 1
        },
        {
          "source": "彩色点染型",
          "target": "旬邑彩贴剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "延川剪纸",
          "value": 1
        },
        {
          "source": "彩色点染型",
          "target": "会宁剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "静乐剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "桐庐剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "浦城剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "水族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "定西剪纸",
          "value": 1
        },
        {
          "source": "民族图腾型",
          "target": "回族剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "太原剪纸",
          "value": 1
        },
        {
          "source": "北方民俗型",
          "target": "海伦剪纸",
          "value": 1
        },
        {
          "source": "南方细腻型",
          "target": "梅山剪纸",
          "value": 1
        }
      ]
    }
  }
};

  const records = stylePayload.records;
  const summary = stylePayload.summary;

  const styleBarEl = document.getElementById("styleBarChart");
  const matrixEl = document.getElementById("styleMatrixChart");
  const graphEl = document.getElementById("relationGraphChart");
  const tabsEl = document.getElementById("styleTabs");
  const projectListEl = document.getElementById("projectList");
  const projectListCountEl = document.getElementById("projectListCount");
  const detailStyleTitleEl = document.getElementById("detailStyleTitle");
  const detailStyleCountEl = document.getElementById("detailStyleCount");
  const detailStyleTextEl = document.getElementById("detailStyleText");

  if (typeof echarts === "undefined") {
    console.error("ECharts 未成功加载，请检查 ./libs/echarts.min.js 路径。");
    return;
  }

  document.getElementById("kpiTotal").textContent = summary.total;
  document.getElementById("kpiRegion").textContent = summary.regionCounts.length;
  document.getElementById("kpiStyle").textContent = summary.styleCounts.length;
  document.getElementById("kpiTopStyle").textContent = summary.styleCounts[0].name;

  const styleBarChart = echarts.init(styleBarEl);
  const matrixChart = echarts.init(matrixEl);
  const graphChart = echarts.init(graphEl);

  let activeStyle = "全部";

  function renderTabs() {
    const styleNames = ["全部", ...summary.styleCounts.map((item) => item.name)];
    tabsEl.innerHTML = styleNames.map((name) => `
      <button class="style-btn ${name === activeStyle ? "active" : ""}" data-style="${name}">
        ${name}
      </button>
    `).join("");

    tabsEl.querySelectorAll(".style-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveStyle(btn.dataset.style);
      });
    });
  }

  function renderStyleBar() {
    const data = summary.styleCounts;
    styleBarChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: "{b}：{c} 项"
      },
      grid: {
        left: 46,
        right: 28,
        top: 34,
        bottom: 44
      },
      xAxis: {
        type: "category",
        data: data.map((item) => item.name),
        axisLabel: {
          color: "#4d4038",
          interval: 0,
          rotate: 18,
          fontWeight: "bold"
        },
        axisLine: { lineStyle: { color: "rgba(107,91,82,0.42)" } }
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLabel: { color: "#6b5b52", formatter: "{value} 项" },
        splitLine: { lineStyle: { color: "rgba(107,91,82,0.12)" } }
      },
      series: [
        {
          name: "项目数量",
          type: "bar",
          barWidth: 42,
          data: data.map((item) => item.value),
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

    styleBarChart.off("click");
    styleBarChart.on("click", function (params) {
      setActiveStyle(params.name);
    });
  }

  function renderMatrix() {
    matrixChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        position: "top",
        formatter: function (params) {
          const style = summary.styleOrder[params.value[0]];
          const region = summary.regionOrder[params.value[1]];
          return `${region} × ${style}：<strong>${params.value[2]}</strong> 项`;
        }
      },
      grid: {
        left: 72,
        right: 24,
        top: 36,
        bottom: 44
      },
      xAxis: {
        type: "category",
        data: summary.styleOrder,
        splitArea: { show: true },
        axisLabel: { color: "#4d4038", rotate: 18, fontWeight: "bold" }
      },
      yAxis: {
        type: "category",
        data: summary.regionOrder,
        splitArea: { show: true },
        axisLabel: { color: "#4d4038", fontWeight: "bold" }
      },
      visualMap: {
        min: 0,
        max: 24,
        calculable: false,
        orient: "horizontal",
        left: "center",
        bottom: 0,
        inRange: {
          color: ["#f7ded2", "#d66a5a", "#8c1f28"]
        },
        textStyle: { color: "#6b5b52" }
      },
      series: [
        {
          name: "地域风格矩阵",
          type: "heatmap",
          data: summary.matrix,
          label: {
            show: true,
            color: "#2f2a27",
            fontWeight: "bold"
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: "rgba(140,31,40,0.35)"
            }
          }
        }
      ]
    });

    matrixChart.off("click");
    matrixChart.on("click", function (params) {
      const style = summary.styleOrder[params.value[0]];
      setActiveStyle(style);
    });
  }

  function renderGraph() {
    graphChart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        formatter: function (params) {
          if (params.dataType === "edge") {
            return `${params.data.source} → ${params.data.target}：${params.data.value || ""}`;
          }
          return `
            <div style="line-height:1.8;max-width:260px;">
              <strong style="color:#8c1f28;">${params.name}</strong><br/>
              类型：${summary.graph.categories[params.data.category]?.name || ""}<br/>
              数量/权重：${params.data.value || 1}
            </div>
          `;
        }
      },
      legend: {
        top: 6,
        left: "center",
        data: summary.graph.categories.map((item) => item.name),
        textStyle: { color: "#6b5b52" }
      },
      series: [
        {
          name: "流派关系",
          type: "graph",
          layout: "force",
          top: 50,
          bottom: 20,
          roam: true,
          draggable: true,
          categories: summary.graph.categories,
          data: summary.graph.nodes,
          links: summary.graph.links,
          force: {
            repulsion: 190,
            edgeLength: [55, 150],
            gravity: 0.08
          },
          label: {
            show: true,
            position: "right",
            formatter: "{b}",
            color: "#2f2a27",
            fontSize: 11
          },
          edgeSymbol: ["none", "arrow"],
          edgeSymbolSize: [0, 7],
          lineStyle: {
            color: "source",
            curveness: 0.18,
            opacity: 0.42,
            width: 1.4
          },
          emphasis: {
            focus: "adjacency",
            lineStyle: {
              width: 3,
              opacity: 0.82
            }
          }
        }
      ]
    });

    graphChart.off("click");
    graphChart.on("click", function (params) {
      if (params.dataType !== "node") return;
      if (summary.styleOrder.includes(params.name)) {
        setActiveStyle(params.name);
      }
    });
  }

  function projectCardTemplate(item) {
    return `
      <article class="project-item">
        <h3>${item.displayName || item.subProject}</h3>
        <div class="project-meta">
          <span><strong>地域系统：</strong>${item.regionGroup}</span>
          <span><strong>申报地区：</strong>${item.declarationRegion}</span>
          <span><strong>视觉特征：</strong>${item.visualFeature}</span>
          <span><strong>色彩特征：</strong>${item.colorFeature}</span>
        </div>
        <div class="badge-row">
          <span class="badge">${item.styleGroup}</span>
          <span class="badge gold">${item.techniqueTags.split(/[；;]/)[0]}</span>
        </div>
      </article>
    `;
  }

  function updateDetail(styleName) {
    let filtered;
    if (styleName === "全部") {
      filtered = records;
      detailStyleTitleEl.textContent = "全部风格";
      detailStyleCountEl.textContent = records.length;
      detailStyleTextEl.innerHTML = `
        当前展示全部 56 项剪纸项目。整体上，北方系统强调民俗生活与节庆装饰，
        南方系统强调线条细密与雅致构图，民族地域系统则突出图腾叙事和仪式性表达。
      `;
    } else {
      filtered = records.filter((item) => item.styleGroup === styleName);
      const desc = summary.styleDescriptions[styleName];
      detailStyleTitleEl.textContent = styleName;
      detailStyleCountEl.textContent = filtered.length;
      detailStyleTextEl.innerHTML = `
        <strong>地域系统：</strong>${desc.regionGroups.join("、")}<br/>
        <strong>视觉特征：</strong>${desc.visualFeature}<br/>
        <strong>纹样标签：</strong>${desc.motifTags}<br/>
        <strong>技法特征：</strong>${desc.techniqueTags}<br/>
        <strong>色彩特征：</strong>${desc.colorFeature}
      `;
    }

    projectListCountEl.textContent = `${filtered.length} 项`;
    projectListEl.innerHTML = filtered.map(projectCardTemplate).join("");
  }

  function setActiveStyle(styleName) {
    activeStyle = styleName;
    renderTabs();
    updateDetail(styleName);

    const dataIndex = summary.styleCounts.findIndex((item) => item.name === styleName);
    styleBarChart.dispatchAction({ type: "downplay", seriesIndex: 0 });
    if (dataIndex !== -1) {
      styleBarChart.dispatchAction({
        type: "highlight",
        seriesIndex: 0,
        dataIndex
      });
    }
  }

  renderTabs();
  renderStyleBar();
  renderMatrix();
  renderGraph();
  updateDetail(activeStyle);

  window.addEventListener("resize", function () {
    styleBarChart.resize();
    matrixChart.resize();
    graphChart.resize();
  });
})();
