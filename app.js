(() => {
      'use strict';

      // ============================================================
      // 1. Japan Regions -> JMA Office Code & Nearest Pressure AMeDAS
      // ============================================================
      const JAPAN_REGIONS = [
        { group: '北海道', items: [
          { code: '016000', name: '北海道（札幌）', short: '札幌', lat: 43.0642, lon: 141.3469, amId: '14163', amName: '札幌' },
          { code: '012000', name: '北海道（旭川）', short: '旭川', lat: 43.7706, lon: 142.3648, amId: '12442', amName: '旭川' },
          { code: '014100', name: '北海道（釧路）', short: '釧路', lat: 42.9849, lon: 144.3814, amId: '19432', amName: '釧路' },
          { code: '015000', name: '北海道（函館）', short: '函館', lat: 41.7687, lon: 140.7288, amId: '23232', amName: '函館' },
        ]},
        { group: '東北', items: [
          { code: '020000', name: '青森県', short: '青森', lat: 40.8244, lon: 140.74, amId: '31312', amName: '青森' },
          { code: '030000', name: '岩手県', short: '盛岡', lat: 39.7036, lon: 141.1527, amId: '33431', amName: '盛岡' },
          { code: '040000', name: '宮城県', short: '仙台', lat: 38.2682, lon: 140.8694, amId: '34392', amName: '仙台' },
          { code: '050000', name: '秋田県', short: '秋田', lat: 39.7186, lon: 140.1024, amId: '32402', amName: '秋田' },
          { code: '060000', name: '山形県', short: '山形', lat: 38.2404, lon: 140.3633, amId: '35426', amName: '山形' },
          { code: '070000', name: '福島県', short: '福島', lat: 37.7503, lon: 140.4676, amId: '36127', amName: '福島' },
        ]},
        { group: '関東', items: [
          { code: '080000', name: '茨城県', short: '水戸', lat: 36.3418, lon: 140.4468, amId: '40201', amName: '水戸' },
          { code: '090000', name: '栃木県', short: '宇都宮', lat: 36.5657, lon: 139.8836, amId: '41277', amName: '宇都宮' },
          { code: '100000', name: '群馬県', short: '前橋', lat: 36.3911, lon: 139.0608, amId: '42251', amName: '前橋' },
          { code: '110000', name: '埼玉県', short: 'さいたま', lat: 35.8569, lon: 139.6489, amId: '44132', amName: '東京' },
          { code: '120000', name: '千葉県', short: '千葉', lat: 35.6051, lon: 140.1233, amId: '45212', amName: '千葉' },
          { code: '130000', name: '東京都', short: '東京', lat: 35.6895, lon: 139.6917, amId: '44132', amName: '東京' },
          { code: '140000', name: '神奈川県', short: '横浜', lat: 35.4478, lon: 139.6425, amId: '46106', amName: '横浜' },
        ]},
        { group: '中部', items: [
          { code: '150000', name: '新潟県', short: '新潟', lat: 37.9026, lon: 139.0236, amId: '54232', amName: '新潟' },
          { code: '160000', name: '富山県', short: '富山', lat: 36.6953, lon: 137.2113, amId: '55102', amName: '富山' },
          { code: '170000', name: '石川県', short: '金沢', lat: 36.5947, lon: 136.6256, amId: '56227', amName: '金沢' },
          { code: '180000', name: '福井県', short: '福井', lat: 36.0652, lon: 136.2216, amId: '57066', amName: '福井' },
          { code: '190000', name: '山梨県', short: '甲府', lat: 35.6642, lon: 138.5684, amId: '49142', amName: '甲府' },
          { code: '200000', name: '長野県', short: '長野', lat: 36.6513, lon: 138.181, amId: '48156', amName: '長野' },
          { code: '210000', name: '岐阜県', short: '岐阜', lat: 35.3912, lon: 136.7223, amId: '52586', amName: '岐阜' },
          { code: '220000', name: '静岡県', short: '静岡', lat: 34.9769, lon: 138.3831, amId: '50331', amName: '静岡' },
          { code: '230000', name: '愛知県', short: '名古屋', lat: 35.1802, lon: 136.9066, amId: '51106', amName: '名古屋' },
        ]},
        { group: '近畿', items: [
          { code: '240000', name: '三重県', short: '津', lat: 34.7303, lon: 136.5086, amId: '53133', amName: '津' },
          { code: '250000', name: '滋賀県', short: '大津', lat: 35.0045, lon: 135.8686, amId: '61286', amName: '京都' },
          { code: '260000', name: '京都府', short: '京都', lat: 35.0211, lon: 135.7556, amId: '61286', amName: '京都' },
          { code: '270000', name: '大阪府', short: '大阪', lat: 34.6863, lon: 135.52, amId: '62078', amName: '大阪' },
          { code: '280000', name: '兵庫県', short: '神戸', lat: 34.6913, lon: 135.183, amId: '63518', amName: '神戸' },
          { code: '290000', name: '奈良県', short: '奈良', lat: 34.6851, lon: 135.8328, amId: '64036', amName: '奈良' },
          { code: '300000', name: '和歌山県', short: '和歌山', lat: 34.226, lon: 135.1675, amId: '65042', amName: '和歌山' },
        ]},
        { group: '中国', items: [
          { code: '310000', name: '鳥取県', short: '鳥取', lat: 35.5039, lon: 134.2377, amId: '69122', amName: '鳥取' },
          { code: '320000', name: '島根県', short: '松江', lat: 35.4723, lon: 133.0505, amId: '68132', amName: '松江' },
          { code: '330000', name: '岡山県', short: '岡山', lat: 34.6618, lon: 133.9344, amId: '66408', amName: '岡山' },
          { code: '340000', name: '広島県', short: '広島', lat: 34.3963, lon: 132.4596, amId: '67437', amName: '広島' },
          { code: '350000', name: '山口県', short: '山口', lat: 34.1859, lon: 131.4714, amId: '81286', amName: '山口' },
        ]},
        { group: '四国', items: [
          { code: '360000', name: '徳島県', short: '徳島', lat: 34.0658, lon: 134.5594, amId: '71106', amName: '徳島' },
          { code: '370000', name: '香川県', short: '高松', lat: 34.3401, lon: 134.0434, amId: '72086', amName: '高松' },
          { code: '380000', name: '愛媛県', short: '松山', lat: 33.8416, lon: 132.7661, amId: '73166', amName: '松山' },
          { code: '390000', name: '高知県', short: '高知', lat: 33.5597, lon: 133.5311, amId: '74182', amName: '高知' },
        ]},
        { group: '九州・沖縄', items: [
          { code: '400000', name: '福岡県', short: '福岡', lat: 33.6064, lon: 130.4183, amId: '82182', amName: '福岡' },
          { code: '410000', name: '佐賀県', short: '佐賀', lat: 33.2494, lon: 130.2988, amId: '85142', amName: '佐賀' },
          { code: '420000', name: '長崎県', short: '長崎', lat: 32.7448, lon: 129.8737, amId: '84496', amName: '長崎' },
          { code: '430000', name: '熊本県', short: '熊本', lat: 32.7898, lon: 130.7417, amId: '86141', amName: '熊本' },
          { code: '440000', name: '大分県', short: '大分', lat: 33.2382, lon: 131.6126, amId: '83216', amName: '大分' },
          { code: '450000', name: '宮崎県', short: '宮崎', lat: 31.9111, lon: 131.4239, amId: '87376', amName: '宮崎' },
          { code: '460100', name: '鹿児島県', short: '鹿児島', lat: 31.5602, lon: 130.5581, amId: '88317', amName: '鹿児島' },
          { code: '471000', name: '沖縄県（那覇）', short: '那覇', lat: 26.2124, lon: 127.6809, amId: '91197', amName: '那覇' },
        ]},
      ];
      const ALL_LOCATIONS = JAPAN_REGIONS.flatMap(g => g.items);

      // Authentic JMA snapshot (2026-12-23 Tokyo) used ONLY when live fetch is blocked/offline
      const FALLBACK_SNAPSHOT = {"fetchedAt":"2026-12-23T08:30:00+09:00","locationCode":"130000","locationName":"東京都","amedasId":"44132","amedasName":"東京","amedas":{"pressure":[1027.6,0],"normalPressure":[1030.7,0],"temp":[4.7,0],"humidity":[71,0],"wind":[2.1,0],"precipitation1h":[0.0,0]},"forecast":[{"publishingOffice":"気象庁","reportDatetime":"2026-12-23T05:00:00+09:00","timeSeries":[{"timeDefines":["2026-12-23T05:00:00+09:00","2026-12-24T00:00:00+09:00"],"areas":[{"area":{"name":"東京地方","code":"130010"},"weatherCodes":["111","102"],"weathers":["晴れ　昼過ぎ　から　くもり　所により　夜遅く　雨","くもり　後　晴れ　明け方　まで　雨"],"winds":["北の風　日中　東の風","北の風　後　北東の風"],"waves":["０．５メートル","０．５メートル"]}]},{"timeDefines":["2026-12-23T06:00:00+09:00","2026-12-23T12:00:00+09:00","2026-12-23T18:00:00+09:00","2026-12-24T00:00:00+09:00","2026-12-24T06:00:00+09:00","2026-12-24T12:00:00+09:00","2026-12-24T18:00:00+09:00"],"areas":[{"area":{"name":"東京地方","code":"130010"},"pops":["0","0","20","50","10","0","0"]}]},{"timeDefines":["2026-12-23T09:00:00+09:00","2026-12-23T00:00:00+09:00","2026-12-24T00:00:00+09:00","2026-12-24T09:00:00+09:00"],"areas":[{"area":{"name":"東京","code":"44132"},"temps":["13","13","6","16"]}]}]},{"publishingOffice":"気象庁","reportDatetime":"2026-12-22T17:00:00+09:00","timeSeries":[{"timeDefines":["2026-12-23T00:00:00+09:00","2026-12-24T00:00:00+09:00","2026-12-25T00:00:00+09:00","2026-12-26T00:00:00+09:00","2026-12-27T00:00:00+09:00","2026-12-28T00:00:00+09:00","2026-12-29T00:00:00+09:00"],"areas":[{"area":{"name":"東京地方","code":"130010"},"weatherCodes":["110","202","202","200","101","101","101"],"pops":["","50","60","40","20","20","20"],"reliabilities":["","","C","B","A","A","A"]}]},{"timeDefines":["2026-12-23T00:00:00+09:00","2026-12-24T00:00:00+09:00","2026-12-25T00:00:00+09:00","2026-12-26T00:00:00+09:00","2026-12-27T00:00:00+09:00","2026-12-28T00:00:00+09:00","2026-12-29T00:00:00+09:00"],"areas":[{"area":{"name":"東京","code":"44132"},"tempsMin":["","5","6","3","1","1","2"],"tempsMinUpper":["","7","8","5","3","4","4"],"tempsMinLower":["","4","5","2","0","0","0"],"tempsMax":["","13","13","10","9","10","13"],"tempsMaxUpper":["","17","17","14","12","13","15"],"tempsMaxLower":["","12","9","9","7","8","10"]}]}]}],"jmaModel":{"windUnitKmh":true,"daily":{"time":["2026-12-22","2026-12-23","2026-12-24","2026-12-25","2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30"],"weather_code":[3,63,63,61,51,2,0,0,3],"temperature_2m_max":[9.6,12.2,15.0,10.2,8.0,4.9,10.1,13.7,9.5],"temperature_2m_min":[0.3,1.6,6.1,5.7,0.9,-0.3,-0.9,1.8,0.9],"precipitation_sum":[0.0,4.0,21.5,4.4,0.8,0.0,0.0,0.0,0.0],"pressure_msl_mean":[1029.5,1028.6,1021.7,1011.8,1006.1,1015.9,1020.3,1015.4,1018.1]},"hourly":{"time":["2026-12-22T00:00","2026-12-22T01:00","2026-12-22T02:00","2026-12-22T03:00","2026-12-22T04:00","2026-12-22T05:00","2026-12-22T06:00","2026-12-22T07:00","2026-12-22T08:00","2026-12-22T09:00","2026-12-22T10:00","2026-12-22T11:00","2026-12-22T12:00","2026-12-22T13:00","2026-12-22T14:00","2026-12-22T15:00","2026-12-22T16:00","2026-12-22T17:00","2026-12-22T18:00","2026-12-22T19:00","2026-12-22T20:00","2026-12-22T21:00","2026-12-22T22:00","2026-12-22T23:00","2026-12-23T00:00","2026-12-23T01:00","2026-12-23T02:00","2026-12-23T03:00","2026-12-23T04:00","2026-12-23T05:00","2026-12-23T06:00","2026-12-23T07:00","2026-12-23T08:00","2026-12-23T09:00","2026-12-23T10:00","2026-12-23T11:00","2026-12-23T12:00","2026-12-23T13:00","2026-12-23T14:00","2026-12-23T15:00","2026-12-23T16:00","2026-12-23T17:00","2026-12-23T18:00","2026-12-23T19:00","2026-12-23T20:00","2026-12-23T21:00","2026-12-23T22:00","2026-12-23T23:00","2026-12-24T00:00","2026-12-24T01:00","2026-12-24T02:00","2026-12-24T03:00","2026-12-24T04:00","2026-12-24T05:00","2026-12-24T06:00","2026-12-24T07:00","2026-12-24T08:00","2026-12-24T09:00","2026-12-24T10:00","2026-12-24T11:00","2026-12-24T12:00","2026-12-24T13:00","2026-12-24T14:00","2026-12-24T15:00","2026-12-24T16:00","2026-12-24T17:00","2026-12-24T18:00","2026-12-24T19:00","2026-12-24T20:00","2026-12-24T21:00","2026-12-24T22:00","2026-12-24T23:00","2026-12-25T00:00","2026-12-25T01:00","2026-12-25T02:00","2026-12-25T03:00","2026-12-25T04:00","2026-12-25T05:00","2026-12-25T06:00","2026-12-25T07:00","2026-12-25T08:00","2026-12-25T09:00","2026-12-25T10:00","2026-12-25T11:00","2026-12-25T12:00","2026-12-25T13:00","2026-12-25T14:00","2026-12-25T15:00","2026-12-25T16:00","2026-12-25T17:00","2026-12-25T18:00","2026-12-25T19:00","2026-12-25T20:00","2026-12-25T21:00","2026-12-25T22:00","2026-12-25T23:00","2026-12-26T00:00","2026-12-26T01:00","2026-12-26T02:00","2026-12-26T03:00","2026-12-26T04:00","2026-12-26T05:00","2026-12-26T06:00","2026-12-26T07:00","2026-12-26T08:00","2026-12-26T09:00","2026-12-26T10:00","2026-12-26T11:00","2026-12-26T12:00","2026-12-26T13:00","2026-12-26T14:00","2026-12-26T15:00","2026-12-26T16:00","2026-12-26T17:00","2026-12-26T18:00","2026-12-26T19:00","2026-12-26T20:00","2026-12-26T21:00","2026-12-26T22:00","2026-12-26T23:00","2026-12-27T00:00","2026-12-27T01:00","2026-12-27T02:00","2026-12-27T03:00","2026-12-27T04:00","2026-12-27T05:00","2026-12-27T06:00","2026-12-27T07:00","2026-12-27T08:00","2026-12-27T09:00","2026-12-27T10:00","2026-12-27T11:00","2026-12-27T12:00","2026-12-27T13:00","2026-12-27T14:00","2026-12-27T15:00","2026-12-27T16:00","2026-12-27T17:00","2026-12-27T18:00","2026-12-27T19:00","2026-12-27T20:00","2026-12-27T21:00","2026-12-27T22:00","2026-12-27T23:00","2026-12-28T00:00","2026-12-28T01:00","2026-12-28T02:00","2026-12-28T03:00","2026-12-28T04:00","2026-12-28T05:00","2026-12-28T06:00","2026-12-28T07:00","2026-12-28T08:00","2026-12-28T09:00","2026-12-28T10:00","2026-12-28T11:00","2026-12-28T12:00","2026-12-28T13:00","2026-12-28T14:00","2026-12-28T15:00","2026-12-28T16:00","2026-12-28T17:00","2026-12-28T18:00","2026-12-28T19:00","2026-12-28T20:00","2026-12-28T21:00","2026-12-28T22:00","2026-12-28T23:00","2026-12-29T00:00","2026-12-29T01:00","2026-12-29T02:00","2026-12-29T03:00","2026-12-29T04:00","2026-12-29T05:00","2026-12-29T06:00","2026-12-29T07:00","2026-12-29T08:00","2026-12-29T09:00","2026-12-29T10:00","2026-12-29T11:00","2026-12-29T12:00","2026-12-29T13:00","2026-12-29T14:00","2026-12-29T15:00","2026-12-29T16:00","2026-12-29T17:00","2026-12-29T18:00","2026-12-29T19:00","2026-12-29T20:00","2026-12-29T21:00","2026-12-29T22:00","2026-12-29T23:00","2026-12-30T00:00","2026-12-30T01:00","2026-12-30T02:00","2026-12-30T03:00","2026-12-30T04:00","2026-12-30T05:00","2026-12-30T06:00","2026-12-30T07:00","2026-12-30T08:00","2026-12-30T09:00","2026-12-30T10:00","2026-12-30T11:00","2026-12-30T12:00","2026-12-30T13:00","2026-12-30T14:00","2026-12-30T15:00","2026-12-30T16:00","2026-12-30T17:00","2026-12-30T18:00","2026-12-30T19:00","2026-12-30T20:00","2026-12-30T21:00","2026-12-30T22:00","2026-12-30T23:00"],"pressure_msl":[1027.4,1027.6,1028.1,1028.3,1028.2,1028.7,1029.6,1030.3,1030.3,1030.9,1030.4,1030.1,1029.4,1028.5,1028.2,1028.8,1029.1,1029.5,1030.3,1030.8,1031.2,1031.4,1031.0,1031.0,1030.9,1031.2,1031.2,1030.5,1030.4,1030.2,1030.3,1030.6,1031.0,1031.0,1030.6,1029.4,1028.0,1026.9,1026.4,1026.4,1026.5,1026.9,1027.0,1026.7,1025.6,1027.0,1026.0,1025.0,1024.6,1023.7,1022.8,1022.1,1022.0,1021.6,1021.0,1021.5,1021.8,1022.0,1022.0,1021.2,1020.3,1019.9,1019.5,1019.5,1019.8,1020.7,1021.5,1021.3,1022.7,1023.0,1022.7,1022.5,1021.7,1020.9,1020.1,1019.6,1019.0,1018.4,1017.8,1017.5,1017.0,1016.4,1015.4,1013.3,1010.8,1009.7,1009.9,1008.1,1007.5,1005.4,1004.5,1004.0,1003.0,1001.6,1001.1,1000.3,999.4,999.4,999.9,1000.5,1001.6,1002.5,1003.6,1004.7,1005.7,1006.4,1006.8,1006.9,1006.9,1006.8,1006.9,1007.2,1007.8,1008.5,1009.3,1010.2,1010.9,1011.5,1011.8,1012.0,1012.1,1012.2,1012.3,1012.6,1013.0,1013.5,1014.1,1014.7,1015.1,1015.5,1015.6,1015.6,1015.5,1015.5,1015.5,1015.8,1016.4,1017.2,1018.2,1019.2,1020.0,1020.6,1020.9,1021.1,1021.1,1021.1,1021.1,1021.1,1021.3,1021.5,1021.7,1021.9,1021.9,1021.8,1021.4,1020.8,1020.1,1019.4,1018.8,1018.5,1018.5,1018.7,1019.1,1019.5,1019.8,1019.9,1019.8,1019.5,1019.1,1018.6,1018.2,1017.9,1017.7,1017.6,1017.5,1017.4,1017.2,1016.8,1016.1,1015.3,1014.3,1013.3,1012.5,1012.1,1012.0,1012.3,1012.7,1013.2,1013.7,1014.1,1014.4,1014.6,1014.8,1015.1,1015.4,1015.8,1016.4,1017.1,1017.9,1018.6,1019.2,1019.6,1019.7,1019.5,1019.1,1018.8,1018.4,1018.3,1018.4,1018.6,1018.9,1019.2,1019.3,1019.3,1019.0,1018.6],"surface_pressure":[1022.3,1022.5,1023.0,1023.2,1023.1,1023.6,1024.5,1025.2,1025.2,1025.8,1025.3,1025.1,1024.4,1023.5,1023.2,1023.8,1024.1,1024.5,1025.3,1025.8,1026.2,1026.4,1025.9,1025.9,1025.8,1026.1,1026.1,1025.4,1025.3,1025.1,1025.2,1025.5,1025.9,1025.9,1025.6,1024.4,1023.1,1022.0,1021.5,1021.5,1021.6,1022.0,1022.0,1021.7,1020.6,1022.0,1021.0,1020.0,1019.6,1018.7,1017.8,1017.1,1017.0,1016.6,1016.0,1016.5,1016.8,1017.0,1017.1,1016.3,1015.5,1015.1,1014.7,1014.7,1015.0,1015.8,1016.6,1016.4,1017.8,1018.0,1017.7,1017.5,1016.7,1015.9,1015.1,1014.6,1014.0,1013.4,1012.8,1012.5,1012.0,1011.4,1010.5,1008.4,1005.9,1004.8,1005.0,1003.2,1002.6,1000.5,999.6,999.1,998.1,996.7,996.2,995.4,994.5,994.5,995.0,995.6,996.7,997.6,998.7,999.8,1000.8,1001.5,1001.9,1002.0,1002.0,1001.9,1002.0,1002.3,1002.9,1003.6,1004.3,1005.2,1005.9,1006.5,1006.8,1007.0,1007.1,1007.2,1007.3,1007.6,1008.0,1008.5,1009.1,1009.7,1010.1,1010.5,1010.6,1010.6,1010.5,1010.5,1010.5,1010.8,1011.4,1012.2,1013.2,1014.2,1014.9,1015.5,1015.8,1016.0,1016.0,1016.0,1016.0,1016.0,1016.2,1016.4,1016.6,1016.8,1016.9,1016.8,1016.4,1015.8,1015.1,1014.5,1013.9,1013.6,1013.6,1013.8,1014.2,1014.5,1014.8,1014.9,1014.8,1014.5,1014.1,1013.6,1013.2,1012.9,1012.7,1012.6,1012.5,1012.4,1012.2,1011.9,1011.2,1010.4,1009.4,1008.5,1007.7,1007.3,1007.2,1007.5,1007.8,1008.3,1008.7,1009.1,1009.4,1009.6,1009.8,1010.1,1010.4,1010.8,1011.4,1012.1,1012.9,1013.6,1014.2,1014.6,1014.7,1014.6,1014.2,1013.9,1013.5,1013.4,1013.5,1013.7,1013.9,1014.2,1014.3,1014.3,1014.0,1013.6],"weather_code":[0,0,0,0,0,1,3,3,2,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,2,2,1,2,2,2,2,51,61,63,63,63,63,63,63,53,51,2,1,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,2,2,2,2,2,2,2,3,2,3,3,2,1,2,61,53,53,61,51,1,2,1,0,0,0,0,0,0,0,0,0,0,0,0,51,51,51,51,51,51,51,51,51,51,51,51,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,3,3,3],"temperature_2m":[1.8,1.6,1.2,1.2,1.0,0.6,0.4,0.4,0.8,2.5,4.6,6.4,7.5,8.6,9.4,9.6,9.2,7.7,7.1,6.1,5.9,5.5,5.0,4.4,3.9,3.6,3.4,2.6,2.5,2.3,2.1,1.6,2.4,4.4,6.8,8.8,10.4,11.5,12.0,12.1,11.2,10.4,9.5,9.5,8.9,8.6,7.6,7.1,6.8,6.7,6.6,6.7,6.8,6.5,6.4,6.2,6.4,7.9,9.9,12.0,13.7,14.7,15.0,14.7,13.5,11.8,11.1,10.2,9.0,8.4,8.2,8.2,7.3,6.8,6.6,6.3,6.1,6.2,6.1,6.0,6.1,6.6,7.2,8.2,9.4,10.2,8.7,8.4,8.2,7.8,7.5,7.3,7.3,7.1,7.0,6.4,5.7,5.6,5.2,5.0,5.3,5.8,6.5,7.1,7.7,8.0,8.0,7.9,7.7,7.3,6.9,6.4,5.8,4.9,4.0,3.0,2.2,1.6,1.3,1.0,0.9,0.9,0.9,1.0,1.0,1.1,1.3,1.4,1.7,2.0,2.4,3.0,3.7,4.3,4.7,4.9,4.6,4.1,3.4,2.6,1.9,1.3,0.8,0.3,-0.3,-0.7,-0.9,-0.8,-0.5,0.1,0.9,1.8,2.8,3.7,4.8,6.1,7.5,8.8,9.7,10.1,9.9,9.3,8.3,7.1,6.1,5.3,4.6,4.0,3.4,2.9,2.6,2.6,2.9,3.5,4.3,5.2,6.2,7.1,8.3,9.8,11.3,12.6,13.5,13.7,13.0,11.6,9.7,7.7,5.9,4.5,3.5,2.6,1.8,1.3,1.0,1.0,1.3,2.1,3.1,4.1,5.2,6.0,6.8,7.6,8.4,9.1,9.5,9.5,9.1,8.3,7.2,6.0,5.0,4.2,3.8,3.4],"precipitation":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.1,1.3,2.6,2.7,3.8,5.3,5.3,3.5,0.7,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.5,0.9,0.6,1.3,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.05,0.05,0.05,0.05,0.05,0.05,0.08,0.08,0.08,0.08,0.08,0.08,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"relative_humidity_2m":[93,92,95,95,96,98,99,99,98,90,79,70,64,59,57,56,59,75,71,79,77,78,79,81,82,82,81,88,86,84,84,89,83,72,62,55,50,47,45,45,63,59,67,60,61,67,80,90,93,95,96,97,98,96,96,90,88,77,67,60,57,54,52,52,56,64,59,70,75,75,74,73,78,79,79,79,81,79,80,81,81,79,76,73,68,68,87,90,93,96,97,98,98,98,97,98,99,96,94,90,82,75,66,58,50,45,41,39,37,36,37,38,41,46,52,58,63,66,66,65,62,59,57,55,55,55,55,56,56,55,53,50,47,43,41,40,41,42,45,47,50,53,56,59,63,66,69,70,70,68,66,63,60,57,53,49,44,40,38,37,39,44,50,56,62,67,71,74,77,79,80,80,78,75,70,65,60,55,50,44,37,32,28,27,29,34,41,48,55,60,64,68,72,75,77,77,75,71,66,61,55,51,47,43,39,35,33,32,33,36,41,45,50,53,56,58],"wind_speed_10m":[2.9,3.0,2.5,3.4,2.6,2.6,4.2,3.5,2.9,4.9,4.5,4.5,4.5,3.6,3.1,2.7,2.6,3.0,3.7,2.6,2.1,3.7,3.4,3.7,3.5,3.7,3.8,2.6,3.1,3.6,3.0,2.9,0.8,2.3,2.5,3.3,4.0,3.0,2.0,1.8,1.5,3.7,3.3,3.7,3.1,1.3,1.4,2.3,3.9,4.2,5.5,5.4,4.0,5.4,4.3,4.0,4.7,5.6,6.3,5.2,6.6,6.7,6.2,5.9,4.7,4.1,5.0,2.9,3.8,4.5,4.3,1.8,4.5,4.4,3.9,3.1,2.9,4.0,3.3,3.1,3.1,3.1,2.5,1.9,1.1,4.2,5.5,4.3,3.3,2.4,1.8,2.1,1.8,2.2,3.4,3.0,3.3,4.4,5.8,8.3,12.0,15.8,20.8,26.0,30.4,32.9,32.9,31.4,28.9,26.3,23.9,22.2,21.5,20.6,20.5,20.2,20.0,19.4,18.3,16.8,15.2,13.7,12.2,11.6,11.3,11.2,11.6,11.9,11.9,11.5,10.5,9.1,7.8,6.2,4.8,4.0,3.7,4.0,5.2,6.7,7.9,8.7,8.9,8.2,7.4,6.6,5.9,5.1,4.6,4.4,4.2,4.0,3.8,4.0,5.0,7.1,10.0,12.6,15.3,16.9,17.4,17.6,17.0,16.4,15.6,14.8,14.0,13.0,12.0,10.9,10.0,9.3,8.5,7.4,6.0,5.0,4.5,4.5,5.3,6.8,8.6,10.4,12.2,13.0,13.0,12.6,11.8,11.2,10.2,9.4,8.9,8.4,7.9,7.6,7.1,7.0,6.9,6.5,6.4,6.1,5.6,5.3,5.1,5.2,6.4,8.2,9.6,10.2,9.6,8.4,7.0,6.3,6.2,6.6,7.1,7.2]}}};

      // ============================================================
      // 2. Constants: Categories, Moods, Weather Code Metadata
      // ============================================================
      const CATEGORIES = {
        work:     { id: 'work',     label: '仕事',   color: '#3B82F6' },
        outing:   { id: 'outing',   label: '外出',   color: '#10B981' },
        health:   { id: 'health',   label: '健康',   color: '#EC4899' },
        shopping: { id: 'shopping', label: '買物',   color: '#F59E0B' },
        hobby:    { id: 'hobby',    label: '趣味',   color: '#8B5CF6' },
        rest:     { id: 'rest',     label: '休憩',   color: '#06B6D4' },
      };

      const MOODS = [
        { id: 'good',   label: '元気',     color: '#10B981' },
        { id: 'normal', label: '普通',     color: '#64748B' },
        { id: 'heavy',  label: 'やや重い', color: '#F59E0B' },
        { id: 'pain',   label: '頭痛注意', color: '#EF4444' },
      ];

      const STORAGE_KEY = 'sora_techo_v1';
      const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

      // Map JMA weatherCodes to rich Japanese labels & scene recipes
      function parseJmaCode(codeStr) {
        const c = String(codeStr || '200');
        const map = {
          '100': { label: '晴れ', type: 'sunny', primary: 'sun', badge: '' },
          '101': { label: '晴れ時々くもり', type: 'partly_cloudy', primary: 'sun', secondary: 'cloud', badge: '時々曇' },
          '102': { label: '晴れ一時雨', type: 'sun_rain', primary: 'sun', secondary: 'rain', badge: '一時雨' },
          '103': { label: '晴れ時々雨', type: 'sun_rain', primary: 'sun', secondary: 'rain', badge: '時々雨' },
          '104': { label: '晴れ一時雪', type: 'sun_snow', primary: 'sun', secondary: 'snow', badge: '一時雪' },
          '105': { label: '晴れ時々雪', type: 'sun_snow', primary: 'sun', secondary: 'snow', badge: '時々雪' },
          '106': { label: '晴れ一時雨か雪', type: 'sun_sleet', primary: 'sun', secondary: 'sleet', badge: '雨か雪' },
          '107': { label: '晴れ時々雨か雪', type: 'sun_sleet', primary: 'sun', secondary: 'sleet', badge: '雨か雪' },
          '108': { label: '晴れ一時雨か雷雨', type: 'sun_thunder', primary: 'sun', secondary: 'thunder', badge: '雷雨' },
          '110': { label: '晴れのち時々くもり', type: 'sun_to_cloud', primary: 'sun', secondary: 'cloud', badge: '→ 曇' },
          '111': { label: '晴れのちくもり', type: 'sun_to_cloud', primary: 'sun', secondary: 'cloud', badge: '→ 曇' },
          '112': { label: '晴れのち一時雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '→ 雨' },
          '113': { label: '晴れのち時々雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '→ 雨' },
          '114': { label: '晴れのち雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '→ 雨' },
          '115': { label: '晴れのち一時雪', type: 'sun_to_snow', primary: 'sun', secondary: 'snow', badge: '→ 雪' },
          '116': { label: '晴れのち時々雪', type: 'sun_to_snow', primary: 'sun', secondary: 'snow', badge: '→ 雪' },
          '117': { label: '晴れのち雪', type: 'sun_to_snow', primary: 'sun', secondary: 'snow', badge: '→ 雪' },
          '118': { label: '晴れのち雨か雪', type: 'sun_sleet', primary: 'sun', secondary: 'sleet', badge: '→ 雨雪' },
          '119': { label: '晴れのち雨か雷雨', type: 'sun_thunder', primary: 'sun', secondary: 'thunder', badge: '→ 雷雨' },
          '120': { label: '晴れ朝夕一時雨', type: 'sun_rain', primary: 'sun', secondary: 'rain', badge: '朝夕雨' },
          '121': { label: '晴れ朝の内一時雨', type: 'sun_rain', primary: 'sun', secondary: 'rain', badge: '朝雨' },
          '122': { label: '晴れ夕方一時雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '夕雨' },
          '123': { label: '晴れ山沿い雷雨', type: 'sun_thunder', primary: 'sun', secondary: 'thunder', badge: '雷雨' },
          '124': { label: '晴れ山沿い雪', type: 'sun_snow', primary: 'sun', secondary: 'snow', badge: '雪' },
          '125': { label: '晴れ午後は雷雨', type: 'sun_thunder', primary: 'sun', secondary: 'thunder', badge: '午後雷' },
          '126': { label: '晴れ昼頃から雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '昼〜雨' },
          '127': { label: '晴れ夕方から雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '夕〜雨' },
          '128': { label: '晴れ夜は雨', type: 'sun_to_rain', primary: 'sun', secondary: 'rain', badge: '夜雨' },
          '130': { label: '朝の内霧のち晴れ', type: 'fog', primary: 'fog', secondary: 'sun', badge: '霧→晴' },
          '131': { label: '晴れ明け方霧', type: 'fog', primary: 'fog', secondary: 'sun', badge: '霧' },
          '132': { label: '晴れ朝夕くもり', type: 'partly_cloudy', primary: 'sun', secondary: 'cloud', badge: '朝夕曇' },
          '140': { label: '晴れ時々雨で雷を伴う', type: 'sun_thunder', primary: 'sun', secondary: 'thunder', badge: '雷雨' },
          '200': { label: 'くもり', type: 'cloudy', primary: 'cloud', badge: '' },
          '201': { label: 'くもり時々晴れ', type: 'cloud_sun', primary: 'cloud', secondary: 'sun', badge: '時々晴' },
          '202': { label: 'くもり一時雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '一時雨' },
          '203': { label: 'くもり時々雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '時々雨' },
          '204': { label: 'くもり一時雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '一時雪' },
          '205': { label: 'くもり時々雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '時々雪' },
          '206': { label: 'くもり一時雨か雪', type: 'sleet', primary: 'cloud', secondary: 'sleet', badge: '雨か雪' },
          '207': { label: 'くもり時々雨か雪', type: 'sleet', primary: 'cloud', secondary: 'sleet', badge: '雨か雪' },
          '208': { label: 'くもり一時雨か雷雨', type: 'thunder', primary: 'thunder', badge: '雷雨' },
          '209': { label: '霧', type: 'fog', primary: 'fog', badge: '霧' },
          '210': { label: 'くもりのち時々晴れ', type: 'cloud_sun', primary: 'cloud', secondary: 'sun', badge: '→ 晴' },
          '211': { label: 'くもりのち晴れ', type: 'cloud_sun', primary: 'cloud', secondary: 'sun', badge: '→ 晴' },
          '212': { label: 'くもりのち一時雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '→ 雨' },
          '213': { label: 'くもりのち時々雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '→ 雨' },
          '214': { label: 'くもりのち雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '→ 雨' },
          '215': { label: 'くもりのち一時雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '→ 雪' },
          '216': { label: 'くもりのち時々雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '→ 雪' },
          '217': { label: 'くもりのち雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '→ 雪' },
          '218': { label: 'くもりのち雨か雪', type: 'sleet', primary: 'cloud', secondary: 'sleet', badge: '→ 雨雪' },
          '219': { label: 'くもりのち雨か雷雨', type: 'thunder', primary: 'thunder', badge: '→ 雷雨' },
          '220': { label: 'くもり朝夕一時雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '朝夕雨' },
          '222': { label: 'くもり夕方一時雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '夕雨' },
          '223': { label: 'くもり日中時々晴れ', type: 'cloud_sun', primary: 'cloud', secondary: 'sun', badge: '日中晴' },
          '224': { label: 'くもり昼頃から雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '昼〜雨' },
          '225': { label: 'くもり夕方から雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '夕〜雨' },
          '226': { label: 'くもり夜は雨', type: 'cloud_rain', primary: 'cloud', secondary: 'rain', badge: '夜雨' },
          '228': { label: 'くもり昼頃から雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '昼〜雪' },
          '229': { label: 'くもり夕方から雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '夕〜雪' },
          '230': { label: 'くもり夜は雪', type: 'cloud_snow', primary: 'cloud', secondary: 'snow', badge: '夜雪' },
          '231': { label: 'くもり海上海岸は霧か霧雨', type: 'fog', primary: 'fog', badge: '霧雨' },
          '240': { label: 'くもり時々雨で雷を伴う', type: 'thunder', primary: 'thunder', badge: '雷雨' },
          '250': { label: 'くもり時々雪で雷を伴う', type: 'thunder', primary: 'thunder', badge: '雷雪' },
          '260': { label: 'くもり一時雪か雨', type: 'sleet', primary: 'sleet', badge: '雪か雨' },
          '270': { label: 'くもり時々雪か雨', type: 'sleet', primary: 'sleet', badge: '雪か雨' },
          '281': { label: 'くもりのち雪か雨', type: 'sleet', primary: 'sleet', badge: '→ 雪雨' },
          '300': { label: '雨', type: 'rain', primary: 'rain', badge: '' },
          '301': { label: '雨時々晴れ', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '時々晴' },
          '302': { label: '雨時々止む', type: 'cloud_rain', primary: 'rain', secondary: 'cloud', badge: '時々止' },
          '303': { label: '雨時々雪', type: 'sleet', primary: 'sleet', badge: '時々雪' },
          '304': { label: '雨か雪', type: 'sleet', primary: 'sleet', badge: '雨か雪' },
          '306': { label: '大雨', type: 'heavy_rain', primary: 'rain', badge: '大雨' },
          '308': { label: '雨で暴風を伴う', type: 'heavy_rain', primary: 'rain', badge: '暴風雨' },
          '309': { label: '雨一時雪', type: 'sleet', primary: 'sleet', badge: '一時雪' },
          '311': { label: '雨のち晴れ', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '→ 晴' },
          '313': { label: '雨のちくもり', type: 'cloud_rain', primary: 'rain', secondary: 'cloud', badge: '→ 曇' },
          '314': { label: '雨のち時々雪', type: 'sleet', primary: 'sleet', badge: '→ 雪' },
          '315': { label: '雨のち雪', type: 'sleet', primary: 'sleet', badge: '→ 雪' },
          '316': { label: '雨か雪のち晴れ', type: 'rain_sun', primary: 'sleet', secondary: 'sun', badge: '→ 晴' },
          '317': { label: '雨か雪のちくもり', type: 'sleet', primary: 'sleet', badge: '→ 曇' },
          '320': { label: '朝の内雨のち晴れ', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '朝雨→晴' },
          '321': { label: '朝の内雨のちくもり', type: 'cloud_rain', primary: 'rain', secondary: 'cloud', badge: '朝雨→曇' },
          '322': { label: '雨朝晩一時雪', type: 'sleet', primary: 'sleet', badge: '朝晩雪' },
          '323': { label: '雨昼頃から晴れ', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '昼〜晴' },
          '324': { label: '雨夕方から晴れ', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '夕〜晴' },
          '325': { label: '雨夜は晴', type: 'rain_sun', primary: 'rain', secondary: 'sun', badge: '夜晴' },
          '326': { label: '雨夕方から雪', type: 'sleet', primary: 'sleet', badge: '夕〜雪' },
          '327': { label: '雨夜は雪', type: 'sleet', primary: 'sleet', badge: '夜雪' },
          '328': { label: '雨一時強く降る', type: 'heavy_rain', primary: 'rain', badge: '強雨' },
          '329': { label: '雨一時みぞれ', type: 'sleet', primary: 'sleet', badge: 'みぞれ' },
          '340': { label: '雪か雨', type: 'sleet', primary: 'sleet', badge: '雪か雨' },
          '350': { label: '雨で雷を伴う', type: 'thunder', primary: 'thunder', badge: '雷雨' },
          '400': { label: '雪', type: 'snow', primary: 'snow', badge: '' },
          '401': { label: '雪時々晴れ', type: 'sun_snow', primary: 'snow', secondary: 'sun', badge: '時々晴' },
          '402': { label: '雪時々止む', type: 'cloud_snow', primary: 'snow', secondary: 'cloud', badge: '時々止' },
          '403': { label: '雪時々雨', type: 'sleet', primary: 'sleet', badge: '時々雨' },
          '405': { label: '大雪', type: 'snow', primary: 'snow', badge: '大雪' },
          '406': { label: '風雪強い', type: 'snow', primary: 'snow', badge: '風雪' },
          '407': { label: '暴風雪', type: 'snow', primary: 'snow', badge: '吹雪' },
          '409': { label: '雪一時雨', type: 'sleet', primary: 'sleet', badge: '一時雨' },
          '411': { label: '雪のち晴れ', type: 'sun_snow', primary: 'snow', secondary: 'sun', badge: '→ 晴' },
          '413': { label: '雪のちくもり', type: 'cloud_snow', primary: 'snow', secondary: 'cloud', badge: '→ 曇' },
          '414': { label: '雪のち雨', type: 'sleet', primary: 'sleet', badge: '→ 雨' },
          '450': { label: '雪で雷を伴う', type: 'thunder', primary: 'thunder', badge: '雷雪' },
        };
        if (map[c]) return map[c];
        const head = c[0];
        if (head === '1') return { label: '晴れ', type: 'sunny', primary: 'sun', badge: '' };
        if (head === '2') return { label: 'くもり', type: 'cloudy', primary: 'cloud', badge: '' };
        if (head === '3') return { label: '雨', type: 'rain', primary: 'rain', badge: '' };
        if (head === '4') return { label: '雪', type: 'snow', primary: 'snow', badge: '' };
        return { label: 'くもり', type: 'cloudy', primary: 'cloud', badge: '' };
      }

      // Map WMO weather code (from JMA model API) to JMA code
      function wmoToJma(wmo) {
        if (wmo === null || wmo === undefined) return '200';
        if (wmo === 0) return '100';
        if (wmo === 1) return '101';
        if (wmo === 2) return '110';
        if (wmo === 3) return '200';
        if (wmo === 45 || wmo === 48) return '209';
        if (wmo >= 51 && wmo <= 55) return '202';
        if (wmo === 56 || wmo === 57) return '206';
        if (wmo === 61) return '300';
        if (wmo === 63) return '300';
        if (wmo === 65) return '306';
        if (wmo === 66 || wmo === 67) return '304';
        if (wmo >= 71 && wmo <= 77) return '400';
        if (wmo >= 80 && wmo <= 82) return '301';
        if (wmo === 85 || wmo === 86) return '401';
        if (wmo >= 95) return '350';
        return '200';
      }

      // ============================================================
      // 3. Detailed Layered SVG Weather Illustration Engine
      // ============================================================
      let _svgIdSeq = 0;
      function makeSnowflake(cx, cy, r, cls = '') {
        const lines = [0, 60, 120].map(deg => {
          const rad = deg * Math.PI / 180;
          const dx = Math.cos(rad) * r;
          const dy = Math.sin(rad) * r;
          return `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="#FFFFFF" stroke-width="${Math.max(1.2, r * 0.24).toFixed(1)}" stroke-linecap="round"/>`;
        }).join('');
        return `<g class="${cls}">${lines}<circle cx="${cx}" cy="${cy}" r="${(r * 0.28).toFixed(1)}" fill="#E0F2FE"/></g>`;
      }

      function renderWeatherArt(code, mode = 'hero', isNight = false) {
        const meta = parseJmaCode(code);
        const uid = `wx${++_svgIdSeq}`;
        const t = meta.type;

        // Sky palettes tailored to weather condition & day/night
        let skyTop, skyBot, hill1, hill2;
        if (isNight && (t === 'sunny' || t === 'partly_cloudy' || t === 'sun_to_cloud')) {
          skyTop = '#1E2A4A'; skyBot = '#3A4F7A'; hill1 = '#263455'; hill2 = '#1B263F';
        } else if (t === 'sunny') {
          skyTop = '#56A9F0'; skyBot = '#BCE5FF'; hill1 = '#86C8B2'; hill2 = '#5EA791';
        } else if (t === 'partly_cloudy' || t === 'sun_to_cloud' || t === 'cloud_sun') {
          skyTop = '#6BAEE5'; skyBot = '#D7EBF7'; hill1 = '#8EB8AA'; hill2 = '#6B9688';
        } else if (t === 'sun_rain' || t === 'sun_to_rain' || t === 'rain_sun') {
          skyTop = '#6D8FB5'; skyBot = '#CAD8E3'; hill1 = '#738E96'; hill2 = '#566F77';
        } else if (t === 'cloudy') {
          skyTop = '#94A6B8'; skyBot = '#DCE4EC'; hill1 = '#97A8B0'; hill2 = '#788992';
        } else if (t === 'cloud_rain' || t === 'rain') {
          skyTop = '#5F748D'; skyBot = '#A9B9C8'; hill1 = '#5B7080'; hill2 = '#445664';
        } else if (t === 'heavy_rain' || t === 'thunder' || t === 'sun_thunder') {
          skyTop = '#3B4861'; skyBot = '#73859E'; hill1 = '#3B495A'; hill2 = '#293545';
        } else if (t === 'snow' || t === 'cloud_snow' || t === 'sun_snow' || t === 'sun_to_snow') {
          skyTop = '#7DA2C6'; skyBot = '#E2EEF7'; hill1 = '#CFE0EC'; hill2 = '#B2C8DA';
        } else if (t === 'sleet' || t === 'sun_sleet') {
          skyTop = '#68829C'; skyBot = '#C5D3DE'; hill1 = '#8DA4B2'; hill2 = '#6A8190';
        } else if (t === 'fog') {
          skyTop = '#A8B7C2'; skyBot = '#E6ECEF'; hill1 = '#A7B6BC'; hill2 = '#899BA2';
        } else {
          skyTop = '#7AA7D2'; skyBot = '#D6E7F5'; hill1 = '#8FB2A7'; hill2 = '#6C8F84';
        }

        const isHero = mode === 'hero';
        const W = isHero ? 200 : 80;
        const H = isHero ? 150 : 64;
        const animate = isHero;

        // Reusable SVG cloud shape builder
        const cloudShape = (cx, cy, scale, fillTop, fillBot, animCls = '') => `
          <g transform="translate(${cx},${cy}) scale(${scale})">
            <g class="${animate ? animCls : ''}">
              <path d="M-38,14 C-46,14 -52,8 -52,0 C-52,-8 -46,-14 -38,-14 C-36,-27 -24,-36 -10,-36 C2,-36 12,-29 17,-19 C20,-21 24,-22 28,-22 C40,-22 49,-12 49,0 C49,8 42,14 34,14 Z" fill="${fillBot}" opacity="0.98"/>
              <path d="M-36,8 C-42,8 -47,3 -47,-3 C-47,-9 -41,-14 -34,-14 C-32,-25 -22,-33 -10,-33 C1,-33 10,-26 15,-17 C18,-18 22,-19 26,-19 C36,-19 43,-11 43,-2 C43,4 38,8 32,8 Z" fill="${fillTop}"/>
              <ellipse cx="-8" cy="-21" rx="14" ry="7" fill="#FFFFFF" opacity="0.38"/>
            </g>
          </g>`;

        // Sun / Moon builder
        const sunArt = (cx, cy, r) => {
          if (isNight) {
            return `
              <g transform="translate(${cx},${cy})">
                <circle r="${r * 1.45}" fill="#FDE68A" opacity="0.16" class="${animate ? 'anim-sun-halo' : ''}"/>
                <path d="M${r * 0.25},-${r * 0.9} A${r * 0.9},${r * 0.9} 0 1,0 ${r * 0.85},${r * 0.35} A${r * 0.7},${r * 0.7} 0 1,1 ${r * 0.25},-${r * 0.9}Z" fill="#FEF08A"/>
                ${isHero ? `
                  <circle cx="-26" cy="-16" r="1.8" fill="#FFF" opacity="0.9"/>
                  <circle cx="28" cy="-22" r="1.4" fill="#FFF" opacity="0.8"/>
                  <circle cx="36" cy="-4" r="1.1" fill="#FFF" opacity="0.65"/>
                ` : ''}
              </g>`;
          }
          const rays = Array.from({ length: 12 }, (_, i) => {
            const a = i * 30 * Math.PI / 180;
            const r1 = r * 1.24, r2 = r * (i % 2 === 0 ? 1.58 : 1.42);
            return `<line x1="${(Math.cos(a) * r1).toFixed(1)}" y1="${(Math.sin(a) * r1).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2).toFixed(1)}" stroke="#FFE484" stroke-width="${isHero ? 3.2 : 2.2}" stroke-linecap="round" opacity="0.88"/>`;
          }).join('');
          return `
            <g transform="translate(${cx},${cy})">
              <circle r="${r * 1.85}" fill="#FFD56B" opacity="0.28" class="${animate ? 'anim-sun-halo' : ''}"/>
              <g class="${animate ? 'anim-sun-rays' : ''}">${rays}</g>
              <circle r="${r}" fill="url(#${uid}-sun)"/>
              <circle cx="${-r * 0.24}" cy="${-r * 0.24}" r="${r * 0.32}" fill="#FFFBEB" opacity="0.5"/>
            </g>`;
        };

        // Rain streaks
        const rainArt = (xs, yStart, len, heavy = false) => {
          const drops = xs.map((x, i) => {
            const cls = animate ? `anim-rain-${(i % 3) + 1}` : '';
            const dy = (i % 2) * (isHero ? 9 : 4);
            return `<line class="${cls}" x1="${x}" y1="${yStart + dy}" x2="${x - (heavy ? 7 : 4.5)}" y2="${yStart + dy + len}" stroke="${heavy ? '#BAE6FD' : '#E0F2FE'}" stroke-width="${isHero ? (heavy ? 2.6 : 2.2) : 1.8}" stroke-linecap="round" opacity="0.9"/>`;
          }).join('');
          const ripples = isHero ? `
            <ellipse class="${animate ? 'anim-ripple' : ''}" cx="${xs[1] - 6}" cy="134" rx="7" ry="2.2" fill="none" stroke="#E0F2FE" stroke-width="1.3" opacity="0.65"/>
            <ellipse class="${animate ? 'anim-ripple' : ''}" cx="${xs[Math.min(3, xs.length - 1)] - 6}" cy="138" rx="6" ry="1.9" fill="none" stroke="#E0F2FE" stroke-width="1.1" opacity="0.55" style="animation-delay:0.55s"/>
          ` : '';
          return drops + ripples;
        };

        // Snowflakes
        const snowArt = (coords, r) => coords.map(([x, y], i) => makeSnowflake(x, y, r, animate ? `anim-snow-${(i % 3) + 1}` : '')).join('');

        // Thunder bolt
        const boltArt = (x, y, s) => `
          <g transform="translate(${x},${y}) scale(${s})" class="${animate ? 'anim-bolt' : ''}">
            <polygon points="4,0 -10,22 0,22 -6,42 15,15 3,15 11,0" fill="#FDE047" stroke="#F59E0B" stroke-width="1.2" stroke-linejoin="round"/>
          </g>`;

        // Build scene content depending on hero vs compact
        let scene = '';
        if (isHero) {
          // Soft distant horizon hills for postcard depth
          const hills = `
            <path d="M0,126 Q52,108 106,123 T200,118 L200,150 L0,150 Z" fill="${hill1}" opacity="0.55"/>
            <path d="M0,136 Q68,120 132,135 T200,129 L200,150 L0,150 Z" fill="${hill2}" opacity="0.68"/>
          `;
          if (t === 'sunny') {
            scene = `
              ${sunArt(102, 62, 27)}
              <path d="M18,98 Q36,92 54,98 Q40,101 18,98Z" fill="#FFFFFF" opacity="0.55" class="${animate ? 'anim-cloud-slow' : ''}"/>
              <path d="M142,36 Q160,31 178,36 Q162,39 142,36Z" fill="#FFFFFF" opacity="0.5" class="${animate ? 'anim-cloud' : ''}"/>
              ${hills}`;
          } else if (t === 'partly_cloudy') {
            scene = `
              ${sunArt(74, 52, 22)}
              ${cloudShape(116, 80, 0.96, '#FFFFFF', '#D5E3EE', 'anim-cloud')}
              ${cloudShape(54, 92, 0.52, '#FFFFFF', '#DFEBF4', 'anim-cloud-slow')}
              ${hills}`;
          } else if (t === 'sun_to_cloud') {
            scene = `
              ${sunArt(68, 52, 22)}
              ${cloudShape(134, 62, 0.65, '#F8FAFC', '#C8D6E3', 'anim-cloud-slow')}
              ${cloudShape(114, 86, 1.02, '#FFFFFF', '#CCD9E6', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'cloud_sun') {
            scene = `
              ${sunArt(132, 54, 21)}
              ${cloudShape(92, 82, 1.06, '#F1F5F9', '#BCCBD9', 'anim-cloud')}
              ${cloudShape(46, 94, 0.55, '#E2E8F0', '#AAB9C8', 'anim-cloud-slow')}
              ${hills}`;
          } else if (t === 'sun_rain' || t === 'sun_to_rain' || t === 'rain_sun') {
            scene = `
              ${sunArt(t === 'rain_sun' ? 142 : 66, 48, 20)}
              ${rainArt([84, 102, 120, 138, 152], 94, 17)}
              ${cloudShape(116, 74, 0.98, '#DCE6F0', '#8FA4BA', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'sun_snow' || t === 'sun_to_snow') {
            scene = `
              ${sunArt(66, 48, 20)}
              ${cloudShape(116, 74, 0.98, '#FFFFFF', '#C6D7E8', 'anim-cloud')}
              ${snowArt([[86, 98], [112, 108], [136, 96], [100, 120], [128, 118]], 5.4)}
              ${hills}`;
          } else if (t === 'sun_sleet') {
            scene = `
              ${sunArt(64, 48, 19)}
              ${rainArt([92, 128, 146], 94, 15)}
              ${snowArt([[110, 100], [138, 112], [102, 118]], 4.8)}
              ${cloudShape(116, 74, 0.98, '#E4ECF3', '#96AAC0', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'sun_thunder') {
            scene = `
              ${sunArt(64, 46, 19)}
              ${boltArt(122, 82, 0.95)}
              ${rainArt([90, 108, 142, 156], 94, 16, true)}
              ${cloudShape(116, 68, 1.0, '#9FB0C4', '#56697F', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'cloudy') {
            scene = `
              ${cloudShape(136, 56, 0.68, '#F1F5F9', '#C0CDD9', 'anim-cloud-slow')}
              ${cloudShape(64, 62, 0.62, '#E6EDF3', '#B4C3D0', 'anim-cloud-slow')}
              ${cloudShape(102, 82, 1.15, '#FFFFFF', '#BAC9D6', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'cloud_rain') {
            scene = `
              ${cloudShape(138, 54, 0.64, '#C8D6E4', '#7C93AA', 'anim-cloud-slow')}
              ${rainArt([62, 82, 102, 122, 142], 92, 18)}
              ${cloudShape(98, 76, 1.08, '#DCE6F0', '#849BB3', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'rain' || t === 'heavy_rain') {
            const heavy = t === 'heavy_rain';
            scene = `
              ${cloudShape(142, 50, 0.72, '#9CB0C4', '#586E84', 'anim-cloud-slow')}
              ${rainArt(heavy ? [44, 62, 80, 98, 116, 134, 152, 168] : [54, 76, 98, 120, 142, 160], 86, heavy ? 24 : 20, heavy)}
              ${cloudShape(98, 70, 1.16, heavy ? '#8DA0B5' : '#A9BCCD', heavy ? '#4B5E73' : '#647C94', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'thunder') {
            scene = `
              ${cloudShape(140, 48, 0.7, '#7D8FA4', '#415165', 'anim-cloud-slow')}
              ${boltArt(104, 76, 1.08)}
              ${rainArt([52, 74, 92, 128, 148, 164], 88, 22, true)}
              ${cloudShape(98, 66, 1.14, '#7E90A6', '#3F5066', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'snow' || t === 'cloud_snow') {
            scene = `
              ${cloudShape(140, 52, 0.65, '#FFFFFF', '#CAD8E6', 'anim-cloud-slow')}
              ${cloudShape(98, 70, 1.1, '#FFFFFF', '#BED0E2', 'anim-cloud')}
              ${snowArt([[58, 96], [84, 108], [108, 94], [134, 106], [156, 95], [70, 122], [122, 122], [148, 119]], 5.8)}
              <path d="M0,130 Q52,116 108,128 T200,122 L200,150 L0,150 Z" fill="#F1F7FC"/>
              <path d="M0,139 Q74,126 144,139 T200,134 L200,150 L0,150 Z" fill="#FFFFFF"/>`;
          } else if (t === 'sleet') {
            scene = `
              ${rainArt([58, 96, 134, 158], 88, 18)}
              ${snowArt([[76, 100], [114, 108], [144, 96], [84, 122], [126, 120]], 5.2)}
              ${cloudShape(100, 68, 1.1, '#CFDAE6', '#7F96AD', 'anim-cloud')}
              ${hills}`;
          } else if (t === 'fog') {
            scene = `
              ${hills}
              <g class="${animate ? 'anim-mist' : ''}">
                <rect x="18" y="48" width="128" height="10" rx="5" fill="#FFFFFF" opacity="0.65"/>
                <rect x="52" y="68" width="132" height="11" rx="5.5" fill="#FFFFFF" opacity="0.72"/>
                <rect x="14" y="90" width="148" height="12" rx="6" fill="#FFFFFF" opacity="0.78"/>
                <rect x="44" y="112" width="140" height="11" rx="5.5" fill="#FFFFFF" opacity="0.68"/>
              </g>`;
          } else {
            scene = `${cloudShape(100, 78, 1.05, '#FFFFFF', '#BDCCD9', 'anim-cloud')}${hills}`;
          }
        } else {
          // Compact rich illustration for 10-day ribbon & 3-slot strip
          if (t === 'sunny') {
            scene = `${sunArt(40, 32, 13)}`;
          } else if (t === 'partly_cloudy' || t === 'sun_to_cloud') {
            scene = `${sunArt(29, 24, 10)}${cloudShape(46, 39, 0.48, '#FFFFFF', '#CEDCE8')}`;
          } else if (t === 'cloud_sun') {
            scene = `${sunArt(51, 24, 10)}${cloudShape(36, 39, 0.5, '#F1F5F9', '#BBCAD8')}`;
          } else if (t === 'sun_rain' || t === 'sun_to_rain' || t === 'rain_sun') {
            scene = `${sunArt(t === 'rain_sun' ? 54 : 26, 22, 9)}${rainArt([30, 42, 54], 42, 11)}${cloudShape(44, 34, 0.48, '#DCE6F0', '#8EA3B8')}`;
          } else if (t === 'cloudy') {
            scene = `${cloudShape(49, 27, 0.34, '#EDF2F7', '#C0CDD9')}${cloudShape(37, 38, 0.54, '#FFFFFF', '#B7C6D4')}`;
          } else if (t === 'cloud_rain' || t === 'rain' || t === 'heavy_rain') {
            scene = `${rainArt([26, 38, 50], 41, 13, t === 'heavy_rain')}${cloudShape(40, 30, 0.55, t === 'heavy_rain' ? '#8EA1B6' : '#C5D5E4', t === 'heavy_rain' ? '#4C5F75' : '#6A829A')}`;
          } else if (t === 'thunder' || t === 'sun_thunder') {
            scene = `${boltArt(39, 31, 0.52)}${cloudShape(40, 27, 0.54, '#8A9BB0', '#44556B')}`;
          } else if (t === 'snow' || t === 'cloud_snow' || t === 'sun_snow' || t === 'sun_to_snow') {
            scene = `${t.startsWith('sun') ? sunArt(24, 22, 8.5) : ''}${cloudShape(40, 30, 0.52, '#FFFFFF', '#C1D2E3')}${snowArt([[28, 46], [42, 52], [54, 45]], 3.6)}`;
          } else if (t === 'sleet' || t === 'sun_sleet') {
            scene = `${rainArt([28, 48], 41, 11)}${snowArt([[39, 48]], 3.6)}${cloudShape(40, 29, 0.52, '#DCE6F0', '#889FB5')}`;
          } else if (t === 'fog') {
            scene = `<rect x="14" y="20" width="44" height="6" rx="3" fill="#FFF" opacity="0.75"/><rect x="22" y="31" width="44" height="6" rx="3" fill="#FFF" opacity="0.82"/><rect x="12" y="42" width="48" height="6" rx="3" fill="#FFF" opacity="0.7"/>`;
          } else {
            scene = `${cloudShape(40, 36, 0.52, '#FFFFFF', '#BDCCD9')}`;
          }
        }

        // Composite flow pill on hero for changing weather
        const badgeSvg = (isHero && meta.badge) ? `
          <g>
            <rect x="10" y="10" width="${meta.badge.length * 13 + 18}" height="24" rx="12" fill="rgba(15,23,42,0.48)"/>
            <text x="${19 + (meta.badge.length * 13) / 2}" y="26.5" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="600">${meta.badge}</text>
          </g>` : '';

        return `
          <svg viewBox="0 0 ${W} ${H}" class="w-full h-full block" role="img" aria-label="${escapeHtml(meta.label)}">
            <defs>
              <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${skyTop}"/>
                <stop offset="100%" stop-color="${skyBot}"/>
              </linearGradient>
              <radialGradient id="${uid}-sun" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#FFF7CD"/>
                <stop offset="55%" stop-color="#FFD24C"/>
                <stop offset="100%" stop-color="#F59E0B"/>
              </radialGradient>
            </defs>
            <rect width="${W}" height="${H}" fill="url(#${uid}-sky)"/>
            ${scene}
            ${badgeSvg}
          </svg>`;
      }

      // ============================================================
      // 4. Date & Geo Helpers
      // ============================================================
      function toJstDateStr(date = new Date()) {
        const jst = new Date(date.getTime() + (date.getTimezoneOffset() + 540) * 60000);
        const y = jst.getFullYear();
        const m = String(jst.getMonth() + 1).padStart(2, '0');
        const d = String(jst.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
      }

      function addDays(dateStr, delta) {
        const [y, m, d] = dateStr.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + delta));
        return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
      }

      function diffDays(a, b) {
        const [ay, am, ad] = a.split('-').map(Number);
        const [by, bm, bd] = b.split('-').map(Number);
        return Math.round((Date.UTC(ay, am - 1, ad) - Date.UTC(by, bm - 1, bd)) / 86400000);
      }

      function formatJpDate(dateStr, withYear = false) {
        const [y, m, d] = dateStr.split('-').map(Number);
        const dow = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
        return withYear ? `${y}年${m}月${d}日(${dow})` : `${m}月${d}日(${dow})`;
      }

      function formatShortDate(dateStr) {
        const [y, m, d] = dateStr.split('-').map(Number);
        const dow = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
        return { m, d, dow, dowIdx: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
      }

      function relDayLabel(dateStr, baseToday) {
        const diff = diffDays(dateStr, baseToday);
        if (diff === 0) return '今日';
        if (diff === 1) return '明日';
        if (diff === 2) return '明後日';
        if (diff === -1) return '昨日';
        return diff > 0 ? `${diff}日後` : `${Math.abs(diff)}日前`;
      }

      function haversineKm(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      }

      function escapeHtml(str) {
        return String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      }

      function cleanJmaText(str) {
        return String(str || '').replace(/　+/g, ' ').replace(/\s+/g, ' ').trim();
      }

      function pressureStatus(deltaFromPrev, dailyRange, minP) {
        // Based on typical Japanese barometric sensitivity guidelines (気象病・低気圧目安)
        if (deltaFromPrev !== null && deltaFromPrev <= -8 || (minP !== null && minP < 1002)) {
          return { label: '急降下警戒', tone: 'error', tip: '気圧が大きく低下する予報です。無理のない予定組み・こまめな休憩と水分補給がおすすめです。' };
        }
        if (deltaFromPrev !== null && deltaFromPrev <= -4 || dailyRange >= 9) {
          return { label: '低下注意', tone: 'warning', tip: '気圧が下がりやすい一日です。頭痛や眠気を感じやすい方は大事な外出や作業に余裕を持たせましょう。' };
        }
        if (deltaFromPrev !== null && deltaFromPrev >= 5) {
          return { label: '上昇傾向', tone: 'primary', tip: '高気圧が張り出し気圧が上昇する傾向です。天気回復とあわせて比較的活動しやすい一日になりそうです。' };
        }
        return { label: '安定', tone: 'success', tip: '大きな気圧変動は少ない見込みです。通常どおり予定を進めやすい一日です。' };
      }

      // ============================================================
      // 5. State & Persistence
      // ============================================================
      const REAL_TODAY = toJstDateStr();
      const state = {
        location: ALL_LOCATIONS.find(l => l.code === '130000'),
        gpsCustomCoords: null,
        pressureMode: 'msl', // 'msl' (海面気圧) | 'sfc' (現地気圧)
        selectedDate: REAL_TODAY,
        calMonth: { y: Number(REAL_TODAY.slice(0, 4)), m: Number(REAL_TODAY.slice(5, 7)) },
        categoryFilter: 'all',
        modalCategory: 'work',
        weatherSource: 'loading', // 'live' | 'fallback'
        fetchedAt: null,
        reportDatetime: null,
        amedas: null,
        amedasStationName: '東京',
        amedasTime: null,
        daysMap: {}, // YYYY-MM-DD -> merged day weather object
        dateList: [],
        events: {}, // YYYY-MM-DD -> Array<Event>
        dailyMeta: {}, // YYYY-MM-DD -> { mood, note }
        lastDeleted: null,
      };

      function loadStorage() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.events && typeof parsed.events === 'object') state.events = parsed.events;
            if (parsed.dailyMeta && typeof parsed.dailyMeta === 'object') state.dailyMeta = parsed.dailyMeta;
            if (parsed.pressureMode === 'sfc' || parsed.pressureMode === 'msl') state.pressureMode = parsed.pressureMode;
            if (parsed.locationCode) {
              const found = ALL_LOCATIONS.find(l => l.code === parsed.locationCode);
              if (found) state.location = found;
            }
            if (parsed.gpsCustomCoords) state.gpsCustomCoords = parsed.gpsCustomCoords;
            return true;
          }
        } catch (e) { /* ignore storage errors */ }
        return false;
      }

      function saveStorage() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            events: state.events,
            dailyMeta: state.dailyMeta,
            pressureMode: state.pressureMode,
            locationCode: state.location.code,
            gpsCustomCoords: state.gpsCustomCoords,
          }));
        } catch (e) { /* ignore quota errors */ }
      }

      function seedInitialEventsIfEmpty() {
        const d = state.selectedDate;
        state.events[d] = [
          { id: 'ev_init_1', title: '朝の確認・今日の予定チェック', start: '09:00', end: '09:30', allDay: false, category: 'work', memo: '天気と気圧推移を確認して外出時間を調整', done: false },
          { id: 'ev_init_2', title: '散歩・リフレッシュ', start: '12:30', end: '13:00', allDay: false, category: 'health', memo: '日中の明るい時間帯に少し歩く', done: false },
          { id: 'ev_init_3', title: '帰宅・買い物', start: '19:30', end: '20:15', allDay: false, category: 'shopping', memo: '夜遅くの天候変化に注意・折りたたみ傘', done: false },
        ];
        saveStorage();
      }

      // ============================================================
      // 6. JMA & Open-Meteo JMA Model Data Fetching + Merging
      // ============================================================
      async function fetchWithTimeout(url, timeoutMs = 8000) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), timeoutMs);
        try {
          const res = await fetch(url, { signal: ctrl.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res;
        } finally {
          clearTimeout(timer);
        }
      }

      async function loadWeatherData() {
        const icon = document.getElementById('refresh-icon');
        icon.classList.add('animate-spin');
        updateStatus('loading', `${state.location.name}の気象庁データを取得中…`);

        const loc = state.location;
        const lat = state.gpsCustomCoords ? state.gpsCustomCoords.lat : loc.lat;
        const lon = state.gpsCustomCoords ? state.gpsCustomCoords.lon : loc.lon;

        try {
          const [jmaForecastRes, latestTsRes, modelRes] = await Promise.all([
            fetchWithTimeout(`https://www.jma.go.jp/bosai/forecast/data/forecast/${loc.code}.json`, 8000),
            fetchWithTimeout(`https://www.jma.go.jp/bosai/amedas/data/latest_time.txt`, 7000),
            fetchWithTimeout(
              `https://api.open-meteo.com/v1/jma?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}` +
              `&hourly=pressure_msl,surface_pressure,weather_code,temperature_2m,precipitation,relative_humidity_2m,wind_speed_10m` +
              `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,pressure_msl_mean` +
              `&wind_speed_unit=ms&timezone=Asia%2FTokyo&past_days=1&forecast_days=8`,
              9000
            ),
          ]);

          const jmaForecast = await jmaForecastRes.json();
          const latestTs = (await latestTsRes.text()).trim();
          const jmaModel = await modelRes.json();

          // Fetch AMeDAS map (best-effort)
          let amedasObs = null;
          let amedasName = loc.amName;
          try {
            const stamp = latestTs.slice(0, 19).replace(/[-T:]/g, '');
            const mapRes = await fetchWithTimeout(`https://www.jma.go.jp/bosai/amedas/data/map/${stamp}.json`, 7000);
            const amMap = await mapRes.json();
            let chosenId = loc.amId;
            if (state.gpsCustomCoords) {
              try {
                const tblRes = await fetchWithTimeout(`https://www.jma.go.jp/bosai/amedas/const/amedastable.json`, 7000);
                const tbl = await tblRes.json();
                let bestDist = Infinity;
                for (const [sid, info] of Object.entries(tbl)) {
                  const obs = amMap[sid];
                  if (obs && obs.normalPressure && obs.normalPressure[0] !== null) {
                    const slat = info.lat[0] + info.lat[1] / 60;
                    const slon = info.lon[0] + info.lon[1] / 60;
                    const d = haversineKm(lat, lon, slat, slon);
                    if (d < bestDist) {
                      bestDist = d;
                      chosenId = sid;
                      amedasName = info.kjName;
                    }
                  }
                }
              } catch (e) { /* keep representative station */ }
            }
            amedasObs = amMap[chosenId] || null;
          } catch (e) { /* optional AMeDAS fallback */ }

          applyMergedWeather({
            source: 'live',
            fetchedAt: latestTs,
            forecast: jmaForecast,
            jmaModel,
            amedas: amedasObs,
            amedasName,
            amedasTime: latestTs,
          });
          updateStatus('live', `気象庁ライブ取得完了（${state.location.name}・${formatIsoHm(latestTs)}更新）`);
        } catch (err) {
          // Graceful fallback to embedded real JMA Tokyo snapshot
          const snap = FALLBACK_SNAPSHOT;
          applyMergedWeather({
            source: 'fallback',
            fetchedAt: snap.fetchedAt,
            forecast: snap.forecast,
            jmaModel: snap.jmaModel,
            amedas: snap.amedas,
            amedasName: snap.amedasName,
            amedasTime: snap.fetchedAt,
          });
          const note = state.location.code !== '130000'
            ? `オフライン表示中：東京都の気象庁保存データ（${formatIsoMdHm(snap.fetchedAt)}取得）を表示しています`
            : `保存データ表示中：気象庁データ（${formatIsoMdHm(snap.fetchedAt)}取得・ライブ通信不可）`;
          updateStatus('fallback', note);
        } finally {
          icon.classList.remove('animate-spin');
        }
      }

      function formatIsoHm(iso) {
        if (!iso || iso.length < 16) return '';
        return iso.slice(11, 16);
      }
      function formatIsoMdHm(iso) {
        if (!iso || iso.length < 16) return '';
        return `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))} ${iso.slice(11, 16)}`;
      }

      function applyMergedWeather({ source, fetchedAt, forecast, jmaModel, amedas, amedasName, amedasTime }) {
        state.weatherSource = source;
        state.fetchedAt = fetchedAt;
        state.reportDatetime = forecast?.[0]?.reportDatetime || null;
        state.amedas = amedas;
        state.amedasStationName = amedasName || state.location.amName;
        state.amedasTime = amedasTime;

        const days = {};
        const ensureDay = (ds) => {
          if (!days[ds]) {
            days[ds] = {
              date: ds,
              weatherCode: null,
              weatherText: '',
              windText: '',
              popMax: null,
              popsDetail: [],
              tempMin: null,
              tempMax: null,
              rainSum: null,
              reliability: '',
              pressureMslMean: null,
              pressureSfcMean: null,
              hourly: [],
            };
          }
          return days[ds];
        };

        // 1) Parse Open-Meteo JMA model data (hourly + daily pressure & weather)
        if (jmaModel?.daily?.time) {
          const d = jmaModel.daily;
          d.time.forEach((ds, i) => {
            const obj = ensureDay(ds);
            obj.weatherCode = wmoToJma(d.weather_code?.[i]);
            obj.tempMax = numOrNull(d.temperature_2m_max?.[i]);
            obj.tempMin = numOrNull(d.temperature_2m_min?.[i]);
            obj.rainSum = numOrNull(d.precipitation_sum?.[i]);
            obj.pressureMslMean = numOrNull(d.pressure_msl_mean?.[i]);
          });
        }
        if (jmaModel?.hourly?.time) {
          const h = jmaModel.hourly;
          const isKmh = Boolean(jmaModel.windUnitKmh);
          h.time.forEach((t, i) => {
            const ds = t.slice(0, 10);
            const hour = Number(t.slice(11, 13));
            const obj = ensureDay(ds);
            const rawWind = numOrNull(h.wind_speed_10m?.[i]);
            obj.hourly.push({
              hour,
              msl: numOrNull(h.pressure_msl?.[i]),
              sfc: numOrNull(h.surface_pressure?.[i]),
              wc: h.weather_code?.[i],
              jmaCode: wmoToJma(h.weather_code?.[i]),
              temp: numOrNull(h.temperature_2m?.[i]),
              rain: numOrNull(h.precipitation?.[i]) ?? 0,
              hum: numOrNull(h.relative_humidity_2m?.[i]),
              wind: rawWind === null ? null : (isKmh ? Math.round((rawWind / 3.6) * 10) / 10 : rawWind),
            });
          });
          // Compute sfc mean (and msl fallback)
          for (const ds of Object.keys(days)) {
            const arr = days[ds].hourly;
            if (!arr.length) continue;
            const sfcVals = arr.map(x => x.sfc).filter(v => v !== null);
            const mslVals = arr.map(x => x.msl).filter(v => v !== null);
            if (sfcVals.length) days[ds].pressureSfcMean = avg(sfcVals);
            if (days[ds].pressureMslMean === null && mslVals.length) days[ds].pressureMslMean = avg(mslVals);
          }
        }

        // 2) Overlay Official JMA Weekly Forecast (forecast[1])
        if (Array.isArray(forecast) && forecast[1]?.timeSeries) {
          const tsW = forecast[1].timeSeries[0];
          const areaW = tsW?.areas?.[0];
          if (tsW?.timeDefines && areaW) {
            tsW.timeDefines.forEach((td, i) => {
              const ds = td.slice(0, 10);
              const obj = ensureDay(ds);
              if (areaW.weatherCodes?.[i]) obj.weatherCode = areaW.weatherCodes[i];
              if (areaW.pops?.[i] !== '' && areaW.pops?.[i] !== undefined) obj.popMax = Number(areaW.pops[i]);
              if (areaW.reliabilities?.[i]) obj.reliability = areaW.reliabilities[i];
            });
          }
          const tsT = forecast[1].timeSeries[1];
          const areaT = tsT?.areas?.[0];
          if (tsT?.timeDefines && areaT) {
            tsT.timeDefines.forEach((td, i) => {
              const ds = td.slice(0, 10);
              const obj = ensureDay(ds);
              if (areaT.tempsMin?.[i] !== '' && areaT.tempsMin?.[i] !== undefined) obj.tempMin = Number(areaT.tempsMin[i]);
              if (areaT.tempsMax?.[i] !== '' && areaT.tempsMax?.[i] !== undefined) obj.tempMax = Number(areaT.tempsMax[i]);
            });
          }
        }

        // 3) Overlay Official JMA Short-Term Forecast (forecast[0]) — highest priority!
        if (Array.isArray(forecast) && forecast[0]?.timeSeries) {
          const ts0 = forecast[0].timeSeries[0];
          const area0 = ts0?.areas?.[0];
          if (ts0?.timeDefines && area0) {
            ts0.timeDefines.forEach((td, i) => {
              const ds = td.slice(0, 10);
              const obj = ensureDay(ds);
              if (area0.weatherCodes?.[i]) obj.weatherCode = area0.weatherCodes[i];
              if (area0.weathers?.[i]) obj.weatherText = cleanJmaText(area0.weathers[i]);
              if (area0.winds?.[i]) obj.windText = cleanJmaText(area0.winds[i]);
            });
          }
          const tsPop = forecast[0].timeSeries[1];
          const areaPop = tsPop?.areas?.[0];
          if (tsPop?.timeDefines && areaPop?.pops) {
            const grouped = {};
            tsPop.timeDefines.forEach((td, i) => {
              const ds = td.slice(0, 10);
              const p = Number(areaPop.pops[i]);
              if (!Number.isNaN(p)) {
                (grouped[ds] ||= []).push({ hour: td.slice(11, 16), pop: p });
              }
            });
            for (const [ds, list] of Object.entries(grouped)) {
              const obj = ensureDay(ds);
              obj.popsDetail = list;
              const mx = Math.max(...list.map(x => x.pop));
              obj.popMax = mx;
            }
          }
          const tsTmp = forecast[0].timeSeries[2];
          const areaTmp = tsTmp?.areas?.[0];
          if (tsTmp?.timeDefines && areaTmp?.temps) {
            const grouped = {};
            tsTmp.timeDefines.forEach((td, i) => {
              const ds = td.slice(0, 10);
              const v = Number(areaTmp.temps[i]);
              if (!Number.isNaN(v)) (grouped[ds] ||= []).push(v);
            });
            for (const [ds, arr] of Object.entries(grouped)) {
              const obj = ensureDay(ds);
              if (arr.length >= 2) {
                const lo = Math.min(...arr);
                const hi = Math.max(...arr);
                if (hi > lo) obj.tempMin = lo;
                obj.tempMax = hi;
              } else if (arr.length === 1) {
                obj.tempMax = Math.max(obj.tempMax ?? -99, arr[0]);
              }
            }
          }
        }

        // Sort dates and compute day-over-day pressure deltas
        const sortedDates = Object.keys(days).sort();
        sortedDates.forEach((ds, idx) => {
          const obj = days[ds];
          const prev = idx > 0 ? days[sortedDates[idx - 1]] : null;
          obj.deltaMsl = (prev && obj.pressureMslMean !== null && prev.pressureMslMean !== null)
            ? round1(obj.pressureMslMean - prev.pressureMslMean) : null;
          obj.deltaSfc = (prev && obj.pressureSfcMean !== null && prev.pressureSfcMean !== null)
            ? round1(obj.pressureSfcMean - prev.pressureSfcMean) : null;

          // Derived min/max/range/avg hum/max wind from hourly
          const hs = obj.hourly;
          const msls = hs.map(x => x.msl).filter(v => v !== null);
          const sfcs = hs.map(x => x.sfc).filter(v => v !== null);
          const hums = hs.map(x => x.hum).filter(v => v !== null);
          const winds = hs.map(x => x.wind).filter(v => v !== null);
          obj.mslMin = msls.length ? Math.min(...msls) : null;
          obj.mslMax = msls.length ? Math.max(...msls) : null;
          obj.sfcMin = sfcs.length ? Math.min(...sfcs) : null;
          obj.sfcMax = sfcs.length ? Math.max(...sfcs) : null;
          obj.humAvg = hums.length ? Math.round(avg(hums)) : null;
          obj.windMax = winds.length ? round1(Math.max(...winds)) : null;
        });

        state.daysMap = days;
        state.dateList = sortedDates;

        // If current selectedDate is outside loaded range and user hasn't picked a far date, keep it if valid
        if (!state.daysMap[state.selectedDate] && sortedDates.includes(REAL_TODAY)) {
          state.selectedDate = REAL_TODAY;
        }
        renderAll();
      }

      function avg(arr) { return arr.reduce((a, b) => a + b, 0) / arr.length; }
      function round1(n) { return Math.round(n * 10) / 10; }
      function numOrNull(v) { return (v === null || v === undefined || Number.isNaN(Number(v))) ? null : Number(v); }

      function getPressureForDay(day) {
        if (!day) return { mean: null, min: null, max: null, delta: null, range: 0 };
        const isMsl = state.pressureMode === 'msl';
        const mean = isMsl ? day.pressureMslMean : day.pressureSfcMean;
        const min = isMsl ? day.mslMin : day.sfcMin;
        const max = isMsl ? day.mslMax : day.sfcMax;
        const delta = isMsl ? day.deltaMsl : day.deltaSfc;
        const range = (min !== null && max !== null) ? round1(max - min) : 0;
        return { mean, min, max, delta, range };
      }

      function getHourPoint(day, hour) {
        if (!day?.hourly?.length) return null;
        return day.hourly.find(x => x.hour === hour) || day.hourly[0];
      }

      function getEventWeatherAlert(day, ev) {
        if (!day?.hourly?.length || ev.allDay || !ev.start) return null;
        const h = Number(ev.start.slice(0, 2));
        const cur = getHourPoint(day, h);
        const prev = getHourPoint(day, Math.max(0, h - 3));
        const next = getHourPoint(day, Math.min(23, h + 2));
        if (!cur) return null;
        const isMsl = state.pressureMode === 'msl';
        const pCur = isMsl ? cur.msl : cur.sfc;
        const pPrev = prev ? (isMsl ? prev.msl : prev.sfc) : null;
        const pNext = next ? (isMsl ? next.msl : next.sfc) : null;
        const alerts = [];

        if (pCur !== null) {
          alerts.push({ kind: 'pressure', text: `${pCur.toFixed(1)}hPa` });
        }
        const drop3 = (pCur !== null && pPrev !== null) ? (pCur - pPrev) : 0;
        const dropAhead = (pCur !== null && pNext !== null) ? (pNext - pCur) : 0;
        if (drop3 <= -2.0 || dropAhead <= -2.0) {
          const d = Math.min(drop3, dropAhead);
          alerts.push({ kind: 'warn', text: `気圧↓ ${d.toFixed(1)}` });
        } else if (pCur !== null && pCur < 1005) {
          alerts.push({ kind: 'warn', text: '低気圧' });
        }

        if (cur.wc >= 71 && cur.wc <= 86) {
          alerts.push({ kind: 'rain', text: '雪予報' });
        } else if (cur.rain >= 0.5 || (cur.wc >= 51 && cur.wc <= 67) || cur.wc >= 80) {
          alerts.push({ kind: 'rain', text: cur.rain >= 0.5 ? `雨 ${cur.rain.toFixed(1)}mm` : '雨の可能性' });
        }
        return alerts;
      }

      // ============================================================
      // 7. Rendering Functions
      // ============================================================
      function updateStatus(mode, message) {
        const dot = document.getElementById('status-dot');
        const msg = document.getElementById('status-message');
        const hdr = document.getElementById('header-source-text');
        msg.textContent = message;
        if (mode === 'live') {
          dot.style.backgroundColor = 'var(--success)';
          hdr.textContent = '気象庁ライブ接続';
        } else if (mode === 'fallback') {
          dot.style.backgroundColor = 'var(--warning)';
          hdr.textContent = '保存データ表示';
        } else {
          dot.style.backgroundColor = 'var(--primary)';
          hdr.textContent = 'データ取得中…';
        }
      }

      function renderAll() {
        document.getElementById('current-location-label').textContent = state.location.name;
        document.getElementById('btn-pressure-mode').textContent = state.pressureMode === 'msl' ? '海面気圧' : '現地気圧';
        renderDateRibbon();
        renderHeroWeather();
        renderPressureChart();
        renderSchedulePanel();
      }

      function renderDateRibbon() {
        const container = document.getElementById('date-ribbon');
        const dates = state.dateList.length ? state.dateList : Array.from({ length: 8 }, (_, i) => addDays(REAL_TODAY, i));
        container.innerHTML = dates.map(ds => {
          const day = state.daysMap[ds];
          const isSel = ds === state.selectedDate;
          const { m, d, dow, dowIdx } = formatShortDate(ds);
          const p = getPressureForDay(day);
          const pVal = p.mean !== null ? Math.round(p.mean) : '—';
          const deltaStr = p.delta !== null ? (p.delta > 0 ? `↑+${p.delta.toFixed(0)}` : p.delta < -1.5 ? `↓${p.delta.toFixed(0)}` : '→') : '';
          const deltaColor = p.delta !== null && p.delta <= -4 ? 'text-[var(--error)]' : (p.delta !== null && p.delta <= -1.5 ? 'text-[var(--warning)]' : 'text-[var(--muted-foreground)]');
          const dowColor = dowIdx === 0 ? 'text-[var(--error)]' : (dowIdx === 6 ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]');
          const evCount = (state.events[ds] || []).length;
          const isToday = ds === REAL_TODAY;

          return `
            <button type="button" data-date="${ds}" class="snap-start shrink-0 w-[78px] sm:w-[88px] rounded-2xl p-2 flex flex-col items-center gap-1 transition border ${
              isSel
                ? 'bg-[var(--primary)]/12 border-[var(--primary)] shadow-sm'
                : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--primary)]/45'
            }">
              <div class="flex items-center gap-1 text-xs leading-none tabular-nums">
                <span class="font-bold">${m}/${d}</span>
                <span class="${dowColor} font-medium">${dow}</span>
              </div>
              <div class="w-[52px] h-[40px] rounded-lg overflow-hidden border border-[var(--border)]/70">
                ${renderWeatherArt(day?.weatherCode || '200', 'mini', false)}
              </div>
              <div class="text-xs font-bold tabular-nums leading-tight">${pVal}<span class="text-[12px] font-normal text-[var(--muted-foreground)] ml-0.5">hPa</span></div>
              <div class="flex items-center justify-center gap-1 text-xs tabular-nums leading-none min-h-[14px]">
                <span class="${deltaColor}">${deltaStr || (isToday ? '今日' : '')}</span>
                ${evCount > 0 ? `<span class="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" title="${evCount}件の予定"></span>` : ''}
              </div>
            </button>`;
        }).join('');

        container.querySelectorAll('button[data-date]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.selectedDate = btn.dataset.date;
            renderAll();
          });
        });

        // Gently scroll selected chip into view on mobile
        const activeBtn = container.querySelector(`button[data-date="${state.selectedDate}"]`);
        if (activeBtn) {
          activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }

      function renderHeroWeather() {
        const ds = state.selectedDate;
        const day = state.daysMap[ds];
        const meta = parseJmaCode(day?.weatherCode || '200');
        const p = getPressureForDay(day);
        const pStatus = pressureStatus(p.delta, p.range, p.min);

        document.getElementById('selected-date-heading').textContent = formatJpDate(ds);
        document.getElementById('selected-day-rel').textContent = relDayLabel(ds, REAL_TODAY);

        // If outside forecast range
        if (!day) {
          document.getElementById('selected-weather-label').textContent = '気象庁の予報範囲外の日付です';
          document.getElementById('hero-weather-art').innerHTML = renderWeatherArt('200', 'hero', false);
          document.getElementById('hero-pressure-caption').textContent = state.pressureMode === 'msl' ? '日平均 海面気圧' : '日平均 現地気圧';
          document.getElementById('hero-pressure-val').textContent = '—';
          document.getElementById('hero-pressure-delta').textContent = '予報期間外';
          const badge = document.getElementById('hero-pressure-badge');
          badge.textContent = '予定のみ管理可';
          badge.className = 'inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)]';
          document.getElementById('hero-temp-max').textContent = '—';
          document.getElementById('hero-temp-min').textContent = '—';
          document.getElementById('amedas-strip').classList.add('hidden');
          document.getElementById('day-period-strip').innerHTML = '';
          document.getElementById('metric-pop').textContent = '—';
          document.getElementById('metric-rain').textContent = '—';
          document.getElementById('metric-hum').textContent = '—';
          document.getElementById('metric-wind').textContent = '—';
          document.getElementById('jma-weather-text').textContent = 'この日付はまだ気象庁の発表期間外です。予定の登録・編集はそのままご利用いただけます。';
          document.getElementById('jma-wind-text').textContent = '';
          document.getElementById('jma-reliability').classList.add('hidden');
          return;
        }

        document.getElementById('selected-weather-label').textContent = meta.label;
        document.getElementById('hero-weather-art').innerHTML = renderWeatherArt(day.weatherCode, 'hero', false);

        // Big numeric pressure display
        document.getElementById('hero-pressure-caption').textContent = state.pressureMode === 'msl' ? '日平均 海面気圧' : '日平均 現地気圧';
        document.getElementById('hero-pressure-val').textContent = p.mean !== null ? p.mean.toFixed(1) : '—';
        document.getElementById('hero-pressure-delta').textContent = p.delta !== null
          ? `前日比 ${p.delta > 0 ? '+' : ''}${p.delta.toFixed(1)} hPa`
          : `変動幅 ${p.range.toFixed(1)} hPa`;

        const toneClasses = {
          error:   'bg-[var(--error)]/15 text-[var(--error)]',
          warning: 'bg-[var(--warning)]/15 text-[var(--warning)]',
          primary: 'bg-[var(--primary)]/15 text-[var(--primary)]',
          success: 'bg-[var(--success)]/15 text-[var(--success)]',
        };
        const badge = document.getElementById('hero-pressure-badge');
        badge.textContent = pStatus.label;
        badge.className = `inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${toneClasses[pStatus.tone]}`;

        document.getElementById('hero-temp-max').textContent = day.tempMax !== null ? `${Math.round(day.tempMax)}°` : '—';
        document.getElementById('hero-temp-min').textContent = day.tempMin !== null ? `${Math.round(day.tempMin)}°` : '—';

        // AMeDAS live observed bar (shown on Today or snapshot's date)
        const amStrip = document.getElementById('amedas-strip');
        const obsDate = state.amedasTime ? state.amedasTime.slice(0, 10) : null;
        if (state.amedas && ds === obsDate) {
          amStrip.classList.remove('hidden');
          document.getElementById('amedas-station-label').textContent = `アメダス${state.amedasStationName} 実測`;
          document.getElementById('amedas-time-label').textContent = `${formatIsoHm(state.amedasTime)}観測`;
          document.getElementById('amedas-normal-p').textContent = state.amedas.normalPressure?.[0] != null ? state.amedas.normalPressure[0].toFixed(1) : '—';
          document.getElementById('amedas-local-p').textContent = state.amedas.pressure?.[0] != null ? state.amedas.pressure[0].toFixed(1) : '—';
          document.getElementById('amedas-temp').textContent = state.amedas.temp?.[0] != null ? state.amedas.temp[0].toFixed(1) : '—';
          document.getElementById('amedas-hum').textContent = state.amedas.humidity?.[0] != null ? Math.round(state.amedas.humidity[0]) : '—';
          document.getElementById('amedas-wind').textContent = state.amedas.wind?.[0] != null ? state.amedas.wind[0].toFixed(1) : '—';
        } else {
          amStrip.classList.add('hidden');
        }

        // 3-Time-Slot detailed weather strip (朝 / 昼 / 夜)
        const slots = [
          { label: '朝', hour: 6, night: false },
          { label: '昼', hour: 12, night: false },
          { label: '夜', hour: 21, night: true },
        ];
        const isMsl = state.pressureMode === 'msl';
        document.getElementById('day-period-strip').innerHTML = slots.map(sl => {
          const pt = getHourPoint(day, sl.hour);
          if (!pt) return '';
          const pNum = isMsl ? pt.msl : pt.sfc;
          return `
            <div class="rounded-xl bg-[var(--content)] border border-[var(--border)] p-2 flex flex-col items-center gap-1 text-center">
              <div class="text-xs font-semibold text-[var(--muted-foreground)]">${sl.label} <span class="tabular-nums font-normal">${sl.hour}時</span></div>
              <div class="w-[62px] h-[44px] rounded-lg overflow-hidden border border-[var(--border)]/60">
                ${renderWeatherArt(pt.jmaCode, 'mini', sl.night)}
              </div>
              <div class="text-xs font-bold tabular-nums leading-tight">${pt.temp !== null ? `${Math.round(pt.temp)}°C` : '—'}</div>
              <div class="text-xs font-semibold text-[var(--primary)] tabular-nums leading-tight">${pNum !== null ? `${pNum.toFixed(1)}` : '—'}<span class="font-normal text-[var(--muted-foreground)] ml-0.5">hPa</span></div>
            </div>`;
        }).join('');

        // Key metrics
        document.getElementById('metric-pop').textContent = day.popMax !== null ? `${day.popMax}%` : '—';
        document.getElementById('metric-rain').textContent = day.rainSum !== null ? `${day.rainSum.toFixed(1)}mm` : '—';
        document.getElementById('metric-hum').textContent = day.humAvg !== null ? `${day.humAvg}%` : '—';
        document.getElementById('metric-wind').textContent = day.windMax !== null ? `${day.windMax.toFixed(1)}m/s` : '—';

        // JMA text details
        const popsHtml = day.popsDetail?.length
          ? `<span class="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5"><span class="whitespace-nowrap">時間帯別降水確率：</span>${day.popsDetail.map(x => `<span class="whitespace-nowrap tabular-nums">${x.hour.slice(0, 2)}時 ${x.pop}%</span>`).join('<span class="opacity-40">/</span>')}</span>`
          : '';
        const windHtml = day.windText ? `<span class="whitespace-nowrap">風：${escapeHtml(day.windText)}</span>` : '';
        document.getElementById('jma-weather-text').textContent = day.weatherText || `気象庁予報：${meta.label}`;
        document.getElementById('jma-wind-text').innerHTML = [windHtml, popsHtml].filter(Boolean).join('　');

        const relEl = document.getElementById('jma-reliability');
        if (day.reliability) {
          relEl.classList.remove('hidden');
          relEl.textContent = `信頼度 ${day.reliability}`;
        } else {
          relEl.classList.add('hidden');
        }

        // Attribution timestamp
        const parts = [];
        if (state.reportDatetime) parts.push(`天気予報発表：${formatIsoMdHm(state.reportDatetime)}`);
        if (state.amedasTime) parts.push(`アメダス観測：${formatIsoMdHm(state.amedasTime)}`);
        document.getElementById('attribution-updated').textContent = parts.join('　｜　');
      }

      function renderPressureChart() {
        const card = document.getElementById('pressure-chart-card');
        const ds = state.selectedDate;
        const day = state.daysMap[ds];
        if (!day?.hourly?.length) {
          card.classList.add('hidden');
          return;
        }
        card.classList.remove('hidden');

        const isMsl = state.pressureMode === 'msl';
        const pts = day.hourly.map(x => ({ ...x, val: isMsl ? x.msl : x.sfc })).filter(x => x.val !== null);
        if (!pts.length) {
          card.classList.add('hidden');
          return;
        }

        const p = getPressureForDay(day);
        document.getElementById('chart-subtitle').textContent =
          `最低 ${p.min?.toFixed(1) ?? '—'} hPa ／ 最高 ${p.max?.toFixed(1) ?? '—'} hPa ／ 変動幅 ${p.range.toFixed(1)} hPa`;

        const minRaw = Math.min(...pts.map(x => x.val));
        const maxRaw = Math.max(...pts.map(x => x.val));
        const pad = Math.max(1.5, (maxRaw - minRaw) * 0.22);
        const yMin = Math.floor((minRaw - pad) * 2) / 2;
        const yMax = Math.ceil((maxRaw + pad) * 2) / 2;
        const ySpan = Math.max(2, yMax - yMin);

        const W = 520, H = 166;
        const ml = 46, mr = 14, mt = 18, mb = 28;
        const iw = W - ml - mr;
        const ih = H - mt - mb;
        const xOf = (h) => ml + (h / 23) * iw;
        const yOf = (v) => mt + ((yMax - v) / ySpan) * ih;

        const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${xOf(pt.hour).toFixed(1)},${yOf(pt.val).toFixed(1)}`).join(' ');
        const areaPath = `${linePath} L${xOf(pts[pts.length - 1].hour).toFixed(1)},${(mt + ih).toFixed(1)} L${xOf(pts[0].hour).toFixed(1)},${(mt + ih).toFixed(1)} Z`;

        // Horizontal reference lines (3 ticks)
        const yTicks = [yMin, (yMin + yMax) / 2, yMax];
        const gridSvg = yTicks.map(v => {
          const y = yOf(v).toFixed(1);
          return `
            <line x1="${ml}" y1="${y}" x2="${W - mr}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1"/>
            <text x="${ml - 6}" y="${Number(y) + 4}" text-anchor="end" fill="var(--muted-foreground)" font-size="12" class="tabular-nums">${Math.round(v)}</text>`;
        }).join('');

        // X axis labels
        const xTicks = [0, 6, 12, 18, 23];
        const xAxisSvg = xTicks.map(h => `
          <text x="${xOf(h).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="var(--muted-foreground)" font-size="12" class="tabular-nums">${h}時</text>`).join('');

        // Plot scheduled events as dots on the pressure curve!
        const evs = (state.events[ds] || []).filter(ev => !ev.allDay && ev.start);
        const evDots = evs.map(ev => {
          const h = Number(ev.start.slice(0, 2));
          const pt = pts.find(x => x.hour === h);
          if (!pt) return '';
          const cat = CATEGORIES[ev.category] || CATEGORIES.work;
          return `
            <g>
              <circle cx="${xOf(h).toFixed(1)}" cy="${yOf(pt.val).toFixed(1)}" r="5.5" fill="${cat.color}" stroke="var(--card)" stroke-width="2">
                <title>${escapeHtml(ev.start)} ${escapeHtml(ev.title)} (${pt.val.toFixed(1)} hPa)</title>
              </circle>
            </g>`;
        }).join('');

        // Interactive hover hit targets
        const hitRects = pts.map(pt => {
          const w = iw / 23;
          return `<rect class="chart-hit" data-hour="${pt.hour}" x="${(xOf(pt.hour) - w / 2).toFixed(1)}" y="${mt}" width="${w.toFixed(1)}" height="${ih}" fill="transparent" style="cursor:crosshair"/>`;
        }).join('');

        const chartEl = document.getElementById('pressure-chart');
        chartEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block select-none" role="img" aria-label="時間帯別気圧グラフ">
            <defs>
              <linearGradient id="pAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.26"/>
                <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            ${gridSvg}
            ${xAxisSvg}
            <path d="${areaPath}" fill="url(#pAreaGrad)"/>
            <path d="${linePath}" fill="none" stroke="var(--primary)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
            <line id="chart-hover-line" x1="0" y1="${mt}" x2="0" y2="${mt + ih}" stroke="var(--primary)" stroke-width="1" stroke-dasharray="2 2" opacity="0"/>
            <circle id="chart-hover-dot" cx="0" cy="0" r="5" fill="var(--primary)" stroke="var(--card)" stroke-width="2" opacity="0"/>
            ${evDots}
            ${hitRects}
          </svg>`;

        const pill = document.getElementById('chart-hover-pill');
        const hLine = document.getElementById('chart-hover-line');
        const hDot = document.getElementById('chart-hover-dot');
        const showHover = (hour) => {
          const pt = pts.find(x => x.hour === hour);
          if (!pt) return;
          const x = xOf(pt.hour).toFixed(1);
          const y = yOf(pt.val).toFixed(1);
          hLine.setAttribute('x1', x); hLine.setAttribute('x2', x); hLine.setAttribute('opacity', '0.75');
          hDot.setAttribute('cx', x); hDot.setAttribute('cy', y); hDot.setAttribute('opacity', '1');
          pill.classList.remove('hidden');
          pill.textContent = `${pt.hour}時  ${pt.val.toFixed(1)} hPa  ${pt.temp !== null ? `${pt.temp.toFixed(1)}°C` : ''}`;
        };
        const hideHover = () => {
          hLine.setAttribute('opacity', '0');
          hDot.setAttribute('opacity', '0');
          pill.classList.add('hidden');
        };
        chartEl.querySelectorAll('.chart-hit').forEach(el => {
          el.addEventListener('pointerenter', () => showHover(Number(el.dataset.hour)));
          el.addEventListener('click', () => showHover(Number(el.dataset.hour)));
        });
        chartEl.addEventListener('pointerleave', hideHover);

        // Numeric checkpoint strip below chart
        document.getElementById('pressure-checkpoints').innerHTML = [0, 6, 12, 18, 23].map(h => {
          const pt = pts.find(x => x.hour === h);
          const prev = pts.find(x => x.hour === Math.max(0, h - 6));
          const diff = (pt && prev && h > 0) ? (pt.val - prev.val) : null;
          const arrow = diff === null ? '基準' : (diff <= -2.0 ? `↓${diff.toFixed(1)}` : (diff >= 2.0 ? `↑+${diff.toFixed(1)}` : '→安定'));
          const aColor = diff === null ? 'text-[var(--muted-foreground)]' : (diff <= -2.0 ? 'text-[var(--error)] font-semibold' : (diff >= 2.0 ? 'text-[var(--success)] font-semibold' : 'text-[var(--muted-foreground)]'));
          return `
            <div class="rounded-lg bg-[var(--content)] py-1.5 px-1 flex flex-col items-center gap-0.5">
              <div class="text-xs text-[var(--muted-foreground)]">${h}時</div>
              <div class="text-xs font-bold leading-tight">${pt ? pt.val.toFixed(1) : '—'}</div>
              <div class="text-xs leading-none ${aColor}">${arrow}</div>
            </div>`;
        }).join('');

        // Contextual tip line
        const pStatus = pressureStatus(p.delta, p.range, p.min);
        document.getElementById('pressure-advice-line').innerHTML = `
          <svg class="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          <span>${escapeHtml(pStatus.tip)}（グラフ上の丸点は予定の時刻です）</span>`;
      }

      function renderSchedulePanel() {
        const ds = state.selectedDate;
        const day = state.daysMap[ds];
        const allEvs = (state.events[ds] || []).slice().sort((a, b) => {
          if (a.allDay && !b.allDay) return -1;
          if (!a.allDay && b.allDay) return 1;
          return (a.start || '').localeCompare(b.start || '');
        });

        document.getElementById('schedule-date-sub').textContent = `${formatJpDate(ds, true)}（${relDayLabel(ds, REAL_TODAY)}）`;
        document.getElementById('schedule-count-badge').textContent = `${allEvs.length}件`;

        // Daily mood selector
        const meta = state.dailyMeta[ds] || { mood: '', note: '' };
        const moodWrap = document.getElementById('mood-selector');
        moodWrap.innerHTML = MOODS.map(m => {
          const active = meta.mood === m.id;
          return `
            <button type="button" data-mood="${m.id}" class="text-xs px-2.5 py-1 rounded-full border transition font-medium ${
              active ? 'text-[#FFFFFF] border-transparent' : 'bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]/40'
            }" style="${active ? `background-color:${m.color}` : ''}">${m.label}</button>`;
        }).join('');
        moodWrap.querySelectorAll('button[data-mood]').forEach(btn => {
          btn.addEventListener('click', () => {
            const cur = state.dailyMeta[ds] || { mood: '', note: '' };
            cur.mood = cur.mood === btn.dataset.mood ? '' : btn.dataset.mood;
            state.dailyMeta[ds] = cur;
            saveStorage();
            renderSchedulePanel();
          });
        });

        const noteInput = document.getElementById('daily-note-input');
        if (document.activeElement !== noteInput) {
          noteInput.value = meta.note || '';
        }

        // Category Filter Chips
        const filterWrap = document.getElementById('filter-chips');
        const filters = [{ id: 'all', label: 'すべて' }, ...Object.values(CATEGORIES)];
        filterWrap.innerHTML = filters.map(f => {
          const active = state.categoryFilter === f.id;
          return `
            <button type="button" data-filter="${f.id}" class="shrink-0 text-xs px-2.5 py-1 rounded-full border transition font-medium ${
              active
                ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent'
                : 'bg-[var(--content)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
            }">${f.label}</button>`;
        }).join('');
        filterWrap.querySelectorAll('button[data-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.categoryFilter = btn.dataset.filter;
            renderSchedulePanel();
          });
        });

        // Filtered list
        const filtered = state.categoryFilter === 'all' ? allEvs : allEvs.filter(e => e.category === state.categoryFilter);
        const listEl = document.getElementById('schedule-list');

        if (!filtered.length) {
          listEl.innerHTML = `
            <div class="rounded-xl border border-dashed border-[var(--border)] bg-[var(--content)]/40 py-10 px-4 text-center space-y-2.5">
              <div class="text-sm font-medium text-[var(--muted-foreground)]">${state.categoryFilter === 'all' ? 'この日の予定はまだ登録されていません' : 'このカテゴリの予定はありません'}</div>
              <button id="btn-empty-add" type="button" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-[var(--primary)]/12 text-[var(--primary)] border border-[var(--primary)]/25 hover:bg-[var(--primary)]/18 transition">
                ＋ 予定を追加する
              </button>
            </div>`;
          document.getElementById('btn-empty-add')?.addEventListener('click', () => openScheduleModal(null));
          return;
        }

        listEl.innerHTML = filtered.map(ev => {
          const cat = CATEGORIES[ev.category] || CATEGORIES.work;
          const alerts = getEventWeatherAlert(day, ev) || [];
          const timeLabel = ev.allDay
            ? '<span class="text-xs font-semibold text-[var(--muted-foreground)]">終日</span>'
            : `<div class="text-sm font-bold tabular-nums leading-tight">${escapeHtml(ev.start || '')}</div>
               ${ev.end ? `<div class="text-xs text-[var(--muted-foreground)] tabular-nums leading-tight">${escapeHtml(ev.end)}</div>` : ''}`;

          const badgesHtml = alerts.map(a => {
            if (a.kind === 'warn') return `<span class="text-xs font-semibold px-1.5 py-0.5 rounded bg-[var(--warning)]/15 text-[var(--warning)] tabular-nums">${escapeHtml(a.text)}</span>`;
            if (a.kind === 'rain') return `<span class="text-xs font-semibold px-1.5 py-0.5 rounded bg-[var(--primary)]/15 text-[var(--primary)] tabular-nums">${escapeHtml(a.text)}</span>`;
            return `<span class="text-xs px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] tabular-nums">${escapeHtml(a.text)}</span>`;
          }).join('');

          return `
            <article class="fade-in flex items-start gap-3 p-3 rounded-xl bg-[var(--content)]/65 border border-[var(--border)] hover:border-[var(--primary)]/40 transition group ${ev.done ? 'opacity-60' : ''}">
              <button type="button" data-toggle-done="${ev.id}" class="mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition ${ev.done ? 'bg-[var(--success)] border-[var(--success)] text-[#FFFFFF]' : 'border-[var(--border)] hover:border-[var(--primary)]'}" aria-label="${ev.done ? '未完了に戻す' : '完了にする'}">
                ${ev.done ? '<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
              </button>

              <div class="w-[48px] shrink-0 pt-0.5 text-center">${timeLabel}</div>

              <div class="w-1 self-stretch rounded-full shrink-0" style="background-color:${cat.color}"></div>

              <div class="flex-1 min-w-0 space-y-1 cursor-pointer" data-edit-event="${ev.id}">
                <div class="flex items-start justify-between gap-2">
                  <div class="text-sm font-semibold leading-snug break-words ${ev.done ? 'line-through text-[var(--muted-foreground)]' : ''}">${escapeHtml(ev.title)}</div>
                  <span class="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full" style="background-color:${cat.color}20;color:${cat.color}">${cat.label}</span>
                </div>
                ${ev.memo ? `<p class="text-xs text-[var(--muted-foreground)] leading-relaxed break-words">${escapeHtml(ev.memo)}</p>` : ''}
                ${badgesHtml ? `<div class="flex flex-wrap items-center gap-1.5 pt-0.5">${badgesHtml}</div>` : ''}
              </div>

              <button type="button" data-del-event="${ev.id}" class="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--error)] hover:bg-[var(--error)]/10 transition shrink-0" aria-label="予定を削除" title="削除">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
              </button>
            </article>`;
        }).join('');

        listEl.querySelectorAll('[data-toggle-done]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const ev = (state.events[ds] || []).find(x => x.id === btn.dataset.toggleDone);
            if (!ev) return;
            ev.done = !ev.done;
            saveStorage();
            renderSchedulePanel();
          });
        });
        listEl.querySelectorAll('[data-edit-event]').forEach(el => {
          el.addEventListener('click', () => openScheduleModal(el.dataset.editEvent));
        });
        listEl.querySelectorAll('[data-del-event]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteEvent(ds, btn.dataset.delEvent);
          });
        });
      }

      // ============================================================
      // 8. Schedule CRUD Modals & Helpers
      // ============================================================
      function renderModalCategoryPills() {
        const wrap = document.getElementById('modal-category-pills');
        wrap.innerHTML = Object.values(CATEGORIES).map(cat => {
          const active = state.modalCategory === cat.id;
          return `
            <button type="button" data-mcat="${cat.id}" class="text-xs px-3 py-1.5 rounded-full border font-medium transition ${
              active ? 'text-[#FFFFFF] border-transparent' : 'bg-[var(--content)] border-[var(--border)] text-[var(--foreground)]'
            }" style="${active ? `background-color:${cat.color}` : ''}">${cat.label}</button>`;
        }).join('');
        wrap.querySelectorAll('button[data-mcat]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.modalCategory = btn.dataset.mcat;
            renderModalCategoryPills();
          });
        });
      }

      function updateModalWeatherHint() {
        const hint = document.getElementById('modal-weather-hint');
        const ds = document.getElementById('input-date').value;
        const start = document.getElementById('input-start').value;
        const allDay = document.getElementById('input-all-day').checked;
        const day = state.daysMap[ds];
        if (!day || allDay || !start) {
          hint.classList.add('hidden');
          return;
        }
        const h = Number(start.slice(0, 2));
        const pt = getHourPoint(day, h);
        if (!pt) { hint.classList.add('hidden'); return; }
        const pVal = state.pressureMode === 'msl' ? pt.msl : pt.sfc;
        const meta = parseJmaCode(pt.jmaCode);
        hint.classList.remove('hidden');
        hint.textContent = `${h}時頃の予報：${meta.label} ／ ${pt.temp !== null ? `${pt.temp.toFixed(1)}°C` : '—'} ／ 気圧 ${pVal !== null ? `${pVal.toFixed(1)} hPa` : '—'}${pt.rain >= 0.2 ? ` ／ 降水 ${pt.rain.toFixed(1)}mm` : ''}`;
      }

      function openScheduleModal(eventId = null) {
        const modal = document.getElementById('modal-schedule');
        const titleEl = document.getElementById('modal-schedule-title');
        const delBtn = document.getElementById('btn-delete-event');
        const editInput = document.getElementById('edit-event-id');

        if (eventId) {
          const ev = (state.events[state.selectedDate] || []).find(x => x.id === eventId);
          if (!ev) return;
          titleEl.textContent = '予定を編集';
          editInput.value = ev.id;
          document.getElementById('input-date').value = state.selectedDate;
          document.getElementById('input-title').value = ev.title;
          document.getElementById('input-all-day').checked = Boolean(ev.allDay);
          document.getElementById('input-start').value = ev.start || '09:00';
          document.getElementById('input-end').value = ev.end || '10:00';
          document.getElementById('input-memo').value = ev.memo || '';
          state.modalCategory = ev.category || 'work';
          delBtn.classList.remove('hidden');
        } else {
          titleEl.textContent = '予定を追加';
          editInput.value = '';
          document.getElementById('input-date').value = state.selectedDate;
          document.getElementById('input-title').value = '';
          document.getElementById('input-all-day').checked = false;
          document.getElementById('input-start').value = '10:00';
          document.getElementById('input-end').value = '11:00';
          document.getElementById('input-memo').value = '';
          state.modalCategory = 'work';
          delBtn.classList.add('hidden');
        }

        document.getElementById('time-fields-row').classList.toggle('hidden', document.getElementById('input-all-day').checked);
        renderModalCategoryPills();
        updateModalWeatherHint();
        modal.classList.remove('hidden');
        setTimeout(() => document.getElementById('input-title').focus(), 80);
      }

      function closeScheduleModal() {
        document.getElementById('modal-schedule').classList.add('hidden');
      }

      function deleteEvent(ds, id) {
        const list = state.events[ds] || [];
        const idx = list.findIndex(x => x.id === id);
        if (idx === -1) return;
        const [removed] = list.splice(idx, 1);
        state.lastDeleted = { ds, ev: removed };
        saveStorage();
        renderAll();
        showToast(`「${removed.title}」を削除しました`, true);
      }

      // ============================================================
      // 9. Location Picker & GPS Geolocation
      // ============================================================
      function openLocationModal() {
        renderLocationList('');
        document.getElementById('location-search').value = '';
        document.getElementById('modal-location').classList.remove('hidden');
      }

      function renderLocationList(query) {
        const q = query.trim().toLowerCase();
        const listEl = document.getElementById('location-list');
        const html = JAPAN_REGIONS.map(group => {
          const matches = group.items.filter(it => !q || it.name.toLowerCase().includes(q) || it.short.toLowerCase().includes(q));
          if (!matches.length) return '';
          return `
            <div class="space-y-1.5">
              <div class="text-xs font-semibold text-[var(--muted-foreground)] px-1">${group.group}</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                ${matches.map(it => {
                  const active = it.code === state.location.code && !state.gpsCustomCoords;
                  return `<button type="button" data-loc-code="${it.code}" class="text-left text-xs px-3 py-2 rounded-xl border transition truncate ${
                    active ? 'bg-[var(--primary)]/12 border-[var(--primary)] text-[var(--primary)] font-semibold' : 'bg-[var(--content)] border-[var(--border)] hover:border-[var(--primary)]/50'
                  }">${it.name}</button>`;
                }).join('')}
              </div>
            </div>`;
        }).join('');
        listEl.innerHTML = html || `<p class="text-xs text-[var(--muted-foreground)] text-center py-6">該当する地域が見つかりません</p>`;
        listEl.querySelectorAll('button[data-loc-code]').forEach(btn => {
          btn.addEventListener('click', () => {
            const loc = ALL_LOCATIONS.find(l => l.code === btn.dataset.locCode);
            if (!loc) return;
            state.location = loc;
            state.gpsCustomCoords = null;
            saveStorage();
            document.getElementById('modal-location').classList.add('hidden');
            loadWeatherData();
          });
        });
      }

      function requestGpsLocation() {
        if (!navigator.geolocation) {
          showToast('この環境では現在地取得を利用できません。地域を手動選択してください。');
          return;
        }
        updateStatus('loading', '現在地の位置情報を取得中…');
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            let best = ALL_LOCATIONS[0];
            let bestDist = Infinity;
            for (const loc of ALL_LOCATIONS) {
              const d = haversineKm(latitude, longitude, loc.lat, loc.lon);
              if (d < bestDist) { bestDist = d; best = loc; }
            }
            state.location = best;
            state.gpsCustomCoords = { lat: latitude, lon: longitude };
            saveStorage();
            document.getElementById('modal-location').classList.add('hidden');
            showToast(`現在地から最寄りの「${best.name}」を選択しました`);
            loadWeatherData();
          },
          () => {
            updateStatus(state.weatherSource, '位置情報の取得が許可されませんでした（手動選択できます）');
            showToast('現在地を取得できませんでした。地域一覧から選択してください。');
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
        );
      }

      // ============================================================
      // 10. Month Calendar Modal
      // ============================================================
      function openCalendarModal() {
        state.calMonth = { y: Number(state.selectedDate.slice(0, 4)), m: Number(state.selectedDate.slice(5, 7)) };
        renderCalendarModal();
        document.getElementById('modal-calendar').classList.remove('hidden');
      }

      function renderCalendarModal() {
        const { y, m } = state.calMonth;
        document.getElementById('cal-month-title').textContent = `${y}年${m}月`;
        const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
        const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
        let html = '';
        for (let i = 0; i < firstDow; i++) html += '<div></div>';
        for (let d = 1; d <= daysInMonth; d++) {
          const ds = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const isSel = ds === state.selectedDate;
          const isToday = ds === REAL_TODAY;
          const hasEv = (state.events[ds] || []).length > 0;
          const hasWx = Boolean(state.daysMap[ds]);
          html += `
            <button type="button" data-cal-date="${ds}" class="relative h-10 rounded-xl flex flex-col items-center justify-center text-xs tabular-nums transition ${
              isSel ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-bold'
              : isToday ? 'bg-[var(--primary)]/14 text-[var(--primary)] font-bold'
              : hasWx ? 'hover:bg-[var(--content)] font-medium'
              : 'hover:bg-[var(--content)] text-[var(--muted-foreground)]'
            }">
              <span>${d}</span>
              ${hasEv ? `<span class="w-1 h-1 rounded-full ${isSel ? 'bg-[#FFFFFF]' : 'bg-[var(--primary)]'} mt-0.5"></span>` : '<span class="h-1 mt-0.5"></span>'}
            </button>`;
        }
        const grid = document.getElementById('cal-days-grid');
        grid.innerHTML = html;
        grid.querySelectorAll('button[data-cal-date]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.selectedDate = btn.dataset.calDate;
            document.getElementById('modal-calendar').classList.add('hidden');
            renderAll();
          });
        });
      }

      // ============================================================
      // 11. Toast & Copy Summary
      // ============================================================
      let toastTimer = null;
      function showToast(msg, allowUndo = false) {
        const el = document.getElementById('toast');
        const msgEl = document.getElementById('toast-msg');
        const undoBtn = document.getElementById('toast-undo');
        msgEl.textContent = msg;
        undoBtn.classList.toggle('hidden', !allowUndo);
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), allowUndo ? 4500 : 2600);
      }

      async function copyDaySummary() {
        const ds = state.selectedDate;
        const day = state.daysMap[ds];
        const p = getPressureForDay(day);
        const evs = (state.events[ds] || []).slice().sort((a, b) => (a.start || '').localeCompare(b.start || ''));
        const lines = [`【${formatJpDate(ds, true)}】${state.location.name}`];
        if (day) {
          lines.push(`天気：${parseJmaCode(day.weatherCode).label}${day.tempMax !== null ? `（最高${Math.round(day.tempMax)}°C / 最低${Math.round(day.tempMin ?? day.tempMax)}°C）` : ''}`);
          lines.push(`気圧：${p.mean !== null ? `${p.mean.toFixed(1)} hPa` : '—'}${p.delta !== null ? `（前日比 ${p.delta > 0 ? '+' : ''}${p.delta.toFixed(1)} hPa）` : ''}`);
        }
        lines.push('--- 予定 ---');
        if (!evs.length) lines.push('（予定なし）');
        evs.forEach(ev => lines.push(`${ev.done ? '✓' : '・'} ${ev.allDay ? '終日' : ev.start} ${ev.title}${ev.memo ? `（${ev.memo}）` : ''}`));
        const txt = lines.join('\n');
        try {
          await navigator.clipboard.writeText(txt);
          showToast('この日の天気・気圧と予定をコピーしました');
        } catch {
          showToast('クリップボードにコピーできませんでした');
        }
      }

      // ============================================================
      // 12. Wire Event Listeners
      // ============================================================
      function bindEvents() {
        document.getElementById('btn-refresh').addEventListener('click', loadWeatherData);
        document.getElementById('btn-location').addEventListener('click', openLocationModal);
        document.getElementById('btn-gps-quick').addEventListener('click', requestGpsLocation);
        document.getElementById('btn-modal-gps').addEventListener('click', requestGpsLocation);
        document.getElementById('btn-today-quick').addEventListener('click', () => {
          state.selectedDate = REAL_TODAY;
          renderAll();
        });
        document.getElementById('btn-pressure-mode').addEventListener('click', () => {
          state.pressureMode = state.pressureMode === 'msl' ? 'sfc' : 'msl';
          saveStorage();
          renderAll();
        });
        document.getElementById('btn-prev-day').addEventListener('click', () => {
          state.selectedDate = addDays(state.selectedDate, -1);
          renderAll();
        });
        document.getElementById('btn-next-day').addEventListener('click', () => {
          state.selectedDate = addDays(state.selectedDate, 1);
          renderAll();
        });
        document.getElementById('btn-copy-day').addEventListener('click', copyDaySummary);

        // Add buttons
        document.getElementById('btn-open-add-desktop').addEventListener('click', () => openScheduleModal(null));
        document.getElementById('fab-add').addEventListener('click', () => openScheduleModal(null));

        // Quick inline add form
        document.getElementById('quick-add-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const title = document.getElementById('quick-title').value.trim();
          if (!title) return;
          const time = document.getElementById('quick-time').value || '10:00';
          const category = document.getElementById('quick-category').value || 'work';
          (state.events[state.selectedDate] ||= []).push({
            id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title, start: time, end: '', allDay: false, category, memo: '', done: false,
          });
          document.getElementById('quick-title').value = '';
          saveStorage();
          renderAll();
          showToast(`「${title}」を追加しました`);
        });

        // Daily note autosave
        document.getElementById('daily-note-input').addEventListener('input', (e) => {
          const cur = state.dailyMeta[state.selectedDate] || { mood: '', note: '' };
          cur.note = e.target.value;
          state.dailyMeta[state.selectedDate] = cur;
          saveStorage();
        });

        // Schedule Modal controls
        document.getElementById('btn-close-schedule-modal').addEventListener('click', closeScheduleModal);
        document.getElementById('btn-cancel-event').addEventListener('click', closeScheduleModal);
        document.getElementById('input-all-day').addEventListener('change', (e) => {
          document.getElementById('time-fields-row').classList.toggle('hidden', e.target.checked);
          updateModalWeatherHint();
        });
        document.getElementById('input-date').addEventListener('change', updateModalWeatherHint);
        document.getElementById('input-start').addEventListener('change', (e) => {
          const startVal = e.target.value;
          const endEl = document.getElementById('input-end');
          if (startVal && (!endEl.value || endEl.value <= startVal)) {
            const [sh, sm] = startVal.split(':').map(Number);
            const nextH = Math.min(23, sh + 1);
            endEl.value = `${String(nextH).padStart(2, '0')}:${String(sh === 23 ? 59 : sm).padStart(2, '0')}`;
          }
          updateModalWeatherHint();
        });

        document.getElementById('form-schedule').addEventListener('submit', (e) => {
          e.preventDefault();
          const id = document.getElementById('edit-event-id').value;
          const targetDate = document.getElementById('input-date').value;
          const title = document.getElementById('input-title').value.trim();
          if (!title || !targetDate) return;
          const allDay = document.getElementById('input-all-day').checked;
          const payload = {
            id: id || `ev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title,
            start: allDay ? '' : document.getElementById('input-start').value,
            end: allDay ? '' : document.getElementById('input-end').value,
            allDay,
            category: state.modalCategory,
            memo: document.getElementById('input-memo').value.trim(),
            done: false,
          };

          if (id) {
            // Remove from old date if moved
            const oldList = state.events[state.selectedDate] || [];
            const oldIdx = oldList.findIndex(x => x.id === id);
            if (oldIdx !== -1) {
              payload.done = oldList[oldIdx].done;
              oldList.splice(oldIdx, 1);
            }
          }
          (state.events[targetDate] ||= []).push(payload);
          state.selectedDate = targetDate;
          saveStorage();
          closeScheduleModal();
          renderAll();
          showToast(id ? '予定を更新しました' : `「${title}」を追加しました`);
        });

        document.getElementById('btn-delete-event').addEventListener('click', () => {
          const id = document.getElementById('edit-event-id').value;
          if (!id) return;
          closeScheduleModal();
          deleteEvent(state.selectedDate, id);
        });

        // Location modal
        document.getElementById('btn-close-location-modal').addEventListener('click', () => document.getElementById('modal-location').classList.add('hidden'));
        document.getElementById('location-search').addEventListener('input', (e) => renderLocationList(e.target.value));

        // Calendar modal
        document.getElementById('btn-calendar-modal').addEventListener('click', openCalendarModal);
        document.getElementById('btn-close-calendar-modal').addEventListener('click', () => document.getElementById('modal-calendar').classList.add('hidden'));
        document.getElementById('cal-prev-month').addEventListener('click', () => {
          state.calMonth.m -= 1;
          if (state.calMonth.m < 1) { state.calMonth.m = 12; state.calMonth.y -= 1; }
          renderCalendarModal();
        });
        document.getElementById('cal-next-month').addEventListener('click', () => {
          state.calMonth.m += 1;
          if (state.calMonth.m > 12) { state.calMonth.m = 1; state.calMonth.y += 1; }
          renderCalendarModal();
        });
        document.getElementById('cal-jump-today').addEventListener('click', () => {
          state.selectedDate = REAL_TODAY;
          document.getElementById('modal-calendar').classList.add('hidden');
          renderAll();
        });

        // Undo toast
        document.getElementById('toast-undo').addEventListener('click', () => {
          if (!state.lastDeleted) return;
          (state.events[state.lastDeleted.ds] ||= []).push(state.lastDeleted.ev);
          state.lastDeleted = null;
          saveStorage();
          document.getElementById('toast').classList.add('hidden');
          renderAll();
        });

        // Close modals on backdrop click or Escape
        ['modal-schedule', 'modal-location', 'modal-calendar'].forEach(mid => {
          document.getElementById(mid).addEventListener('click', (e) => {
            if (e.target.id === mid) e.currentTarget.classList.add('hidden');
          });
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            ['modal-schedule', 'modal-location', 'modal-calendar'].forEach(mid => document.getElementById(mid).classList.add('hidden'));
          }
        });
      }

      // ============================================================
      // 13. Init
      // ============================================================
      const hadStorage = loadStorage();
      if (!hadStorage) seedInitialEventsIfEmpty();
      bindEvents();

      // Render fallback snapshot immediately for instant paint, then attempt live JMA refresh
      applyMergedWeather({
        source: 'fallback',
        fetchedAt: FALLBACK_SNAPSHOT.fetchedAt,
        forecast: FALLBACK_SNAPSHOT.forecast,
        jmaModel: FALLBACK_SNAPSHOT.jmaModel,
        amedas: FALLBACK_SNAPSHOT.amedas,
        amedasName: FALLBACK_SNAPSHOT.amedasName,
        amedasTime: FALLBACK_SNAPSHOT.fetchedAt,
      });
      loadWeatherData();
    })();
