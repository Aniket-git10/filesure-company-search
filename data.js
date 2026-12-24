const companies = [
 {
  "number": "U63241UP2023PTC100000",
  "name": "Chandika Textiles Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2023-07-22",
  "status": "Strike Off",
  "capital": 14200000
 },
 {
  "number": "U26441RJ1988PLC100137",
  "name": "Bluepeak Infra India Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1988-03-18",
  "status": "Active",
  "capital": 1500000
 },
 {
  "number": "U63583TN2003PTC100274",
  "name": "Kaveriya Trading India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2003-11-25",
  "status": "Strike Off",
  "capital": 10200000
 },
 {
  "number": "U91543WB1991PTC100411",
  "name": "Quillon Agro India Private Limited",
  "old": "Everline Foods Pvt Ltd",
  "state": "West Bengal",
  "date": "1991-10-04",
  "status": "Active",
  "capital": 47400000
 },
 {
  "number": "U77625KA1992PTC100548",
  "name": "Parvatiya Trading Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1992-08-08",
  "status": "Active",
  "capital": 46700000
 },
 {
  "number": "U16488TG1997PTC100685",
  "name": "Manthan Logistics Private Limited",
  "old": "Harbourly Electricals Private Limited",
  "state": "Telangana",
  "date": "1997-10-23",
  "status": "Active",
  "capital": 42900000
 },
 {
  "number": "U17981RJ2009PTC100822",
  "name": "Sahyadriya Healthcare Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2009-04-28",
  "status": "Amalgamated",
  "capital": 34000000
 },
 {
  "number": "U20696TG2013PTC100959",
  "name": "Sahyadriya Logistics India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2013-04-03",
  "status": "Strike Off",
  "capital": 41500000
 },
 {
  "number": "U15116WB1993PTC101096",
  "name": "Bluepeak Trading Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1993-10-15",
  "status": "Amalgamated",
  "capital": 8300000
 },
 {
  "number": "U61825MH1991PTC101233",
  "name": "Bluepeak Chemicals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1991-09-28",
  "status": "Active",
  "capital": 38800000
 },
 {
  "number": "U34950MH2019PTC101370",
  "name": "Kaveriya Trading Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2019-05-11",
  "status": "Strike Off",
  "capital": 8500000
 },
 {
  "number": "U33447KL1989PTC101507",
  "name": "Bluepeak Software India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1989-04-20",
  "status": "Active",
  "capital": 44600000
 },
 {
  "number": "U43191KA2020PTC101644",
  "name": "Zephyrus Logistics Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2020-02-09",
  "status": "Strike Off",
  "capital": 14600000
 },
 {
  "number": "U39395MH1999PTC101781",
  "name": "Chandika Textiles India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1999-12-16",
  "status": "Active",
  "capital": 10700000
 },
 {
  "number": "U87474KA2021PLC101918",
  "name": "Manthan Steels India Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2021-12-24",
  "status": "Under Liquidation",
  "capital": 33700000
 },
 {
  "number": "U80156RJ2000PTC102055",
  "name": "Yashodeep Agro Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2000-10-02",
  "status": "Active",
  "capital": 4900000
 },
 {
  "number": "U55876TG1990PTC102192",
  "name": "Kaveriya Chemicals Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1990-05-19",
  "status": "Amalgamated",
  "capital": 12500000
 },
 {
  "number": "U95885KL2008PTC102329",
  "name": "Yashodeep Chemicals Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2008-12-21",
  "status": "Amalgamated",
  "capital": 42300000
 },
 {
  "number": "U85618WB2013PLC102466",
  "name": "Nilgirica Foods Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2013-08-01",
  "status": "Amalgamated",
  "capital": 35700000
 },
 {
  "number": "U53217MH1991PTC102603",
  "name": "Harbourly Agro India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1991-02-26",
  "status": "Active",
  "capital": 11400000
 },
 {
  "number": "U86586MH2014PLC102740",
  "name": "Vasundhra Packaging Limited",
  "old": "Udayan Healthcare Limited",
  "state": "Maharashtra",
  "date": "2014-05-09",
  "status": "Under Liquidation",
  "capital": 19400000
 },
 {
  "number": "U98362GJ2011PTC102877",
  "name": "Zephyrus Electricals Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2011-11-11",
  "status": "Active",
  "capital": 47000000
 },
 {
  "number": "U53131KA2023PTC103014",
  "name": "Falconry Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2023-02-20",
  "status": "Active",
  "capital": 29300000
 },
 {
  "number": "U34882MH2008PTC103151",
  "name": "Harbourly Software India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2008-01-09",
  "status": "Active",
  "capital": 33500000
 },
 {
  "number": "U29657RJ2015PTC103288",
  "name": "Everline Electricals India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2015-10-24",
  "status": "Under Liquidation",
  "capital": 44200000
 },
 {
  "number": "U21546KA2008PLC103425",
  "name": "Westbrooke Steels Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2008-10-10",
  "status": "Amalgamated",
  "capital": 1700000
 },
 {
  "number": "U75355DL2019PLC103562",
  "name": "Girnar Infra (India) Limited",
  "old": "",
  "state": "Delhi",
  "date": "2019-04-01",
  "status": "Active",
  "capital": 34200000
 },
 {
  "number": "U99973WB1988PLC103699",
  "name": "Rangoliya Trading Limited",
  "old": "Udayan Electricals Limited",
  "state": "West Bengal",
  "date": "1988-10-25",
  "status": "Under Liquidation",
  "capital": 19600000
 },
 {
  "number": "U45965TN1987PTC103836",
  "name": "Rangoliya Healthcare Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1987-02-27",
  "status": "Active",
  "capital": 45600000
 },
 {
  "number": "U64631GJ2023PTC103973",
  "name": "Rangoliya Steels India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2023-03-07",
  "status": "Amalgamated",
  "capital": 22800000
 },
 {
  "number": "U41667KA1994PTC104110",
  "name": "Manthan Logistics Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1994-04-25",
  "status": "Active",
  "capital": 600000
 },
 {
  "number": "U78103KL2005PLC104247",
  "name": "Tarangini Chemicals Limited",
  "old": "",
  "state": "Kerala",
  "date": "2005-07-06",
  "status": "Active",
  "capital": 41800000
 },
 {
  "number": "U42279DL2015PLC104384",
  "name": "Udayan Healthcare Limited",
  "old": "",
  "state": "Delhi",
  "date": "2015-01-12",
  "status": "Active",
  "capital": 27200000
 },
 {
  "number": "U64183RJ1994PLC104521",
  "name": "Udayan Infra Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1994-04-05",
  "status": "Active",
  "capital": 7800000
 },
 {
  "number": "U62755UP2012PTC104658",
  "name": "Kaveriya Foods Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2012-09-16",
  "status": "Active",
  "capital": 15000000
 },
 {
  "number": "U77214RJ2016PTC104795",
  "name": "Sahyadriya Foods Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2016-11-23",
  "status": "Active",
  "capital": 11200000
 },
 {
  "number": "U43490MH1995PTC104932",
  "name": "Falconry Software Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1995-07-21",
  "status": "Active",
  "capital": 14600000
 },
 {
  "number": "U37014TN1989PTC105069",
  "name": "Vasundhra Steels India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1989-04-06",
  "status": "Active",
  "capital": 37800000
 },
 {
  "number": "U33655GJ1999PTC105206",
  "name": "Lotusfield Textiles India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1999-06-18",
  "status": "Active",
  "capital": 39700000
 },
 {
  "number": "U16099UP1985PTC105343",
  "name": "Sahyadriya Trading Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1985-11-24",
  "status": "Active",
  "capital": 17800000
 },
 {
  "number": "U19841WB2015PTC105480",
  "name": "Devgiri Packaging India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2015-07-27",
  "status": "Active",
  "capital": 38200000
 },
 {
  "number": "U53599GJ2003PTC105617",
  "name": "Devgiri Chemicals Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2003-04-02",
  "status": "Amalgamated",
  "capital": 3500000
 },
 {
  "number": "U24696KA2011PTC105754",
  "name": "Zephyrus Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2011-06-24",
  "status": "Amalgamated",
  "capital": 19600000
 },
 {
  "number": "U41292RJ1989PTC105891",
  "name": "Lotusfield Chemicals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1989-12-27",
  "status": "Active",
  "capital": 48100000
 },
 {
  "number": "U13715WB2013PLC106028",
  "name": "Nilgirica Textiles Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2013-08-21",
  "status": "Under Liquidation",
  "capital": 12000000
 },
 {
  "number": "U93910KA2020PTC106165",
  "name": "Kaveriya Foods Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2020-09-28",
  "status": "Active",
  "capital": 7600000
 },
 {
  "number": "U89691DL2001PTC106302",
  "name": "Indrayani Packaging (India) Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2001-11-06",
  "status": "Active",
  "capital": 45500000
 },
 {
  "number": "U35223KL2024PLC106439",
  "name": "Orchidale Electricals India Limited",
  "old": "",
  "state": "Kerala",
  "date": "2024-02-21",
  "status": "Amalgamated",
  "capital": 18400000
 },
 {
  "number": "U86288KA2010PTC106576",
  "name": "Rangoliya Textiles India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2010-02-13",
  "status": "Strike Off",
  "capital": 4100000
 },
 {
  "number": "U94768MH1999PTC106713",
  "name": "Orchidale Trading (India) Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1999-10-08",
  "status": "Strike Off",
  "capital": 21800000
 },
 {
  "number": "U74772KA2005PTC106850",
  "name": "Vasundhra Agro Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2005-12-16",
  "status": "Active",
  "capital": 18100000
 },
 {
  "number": "U32382KA2017PLC106987",
  "name": "Vasundhra Agro India Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2017-01-26",
  "status": "Active",
  "capital": 33000000
 },
 {
  "number": "U80811WB2021PLC107124",
  "name": "Indrayani Steels Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2021-06-25",
  "status": "Active",
  "capital": 15800000
 },
 {
  "number": "U84444MH1986PTC107261",
  "name": "Udayan Textiles Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1986-07-27",
  "status": "Strike Off",
  "capital": 41400000
 },
 {
  "number": "U76948MH1992PTC107398",
  "name": "Indrayani Healthcare Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1992-03-08",
  "status": "Active",
  "capital": 34200000
 },
 {
  "number": "U45844DL2005PTC107535",
  "name": "Quillon Textiles India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2005-04-21",
  "status": "Under Liquidation",
  "capital": 18200000
 },
 {
  "number": "U49858GJ1988PTC107672",
  "name": "Rangoliya Trading India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1988-05-02",
  "status": "Strike Off",
  "capital": 31500000
 },
 {
  "number": "U72573WB2013PTC107809",
  "name": "Bluepeak Textiles India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2013-03-19",
  "status": "Active",
  "capital": 40000000
 },
 {
  "number": "U42326GJ1987PTC107946",
  "name": "Parvatiya Trading Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1987-11-17",
  "status": "Active",
  "capital": 42600000
 },
 {
  "number": "U10977TN1991PTC108083",
  "name": "Manthan Trading Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1991-10-25",
  "status": "Active",
  "capital": 26000000
 },
 {
  "number": "U38445UP2012PTC108220",
  "name": "Harbourly Steels India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2012-10-24",
  "status": "Amalgamated",
  "capital": 15800000
 },
 {
  "number": "U50097TN2012PTC108357",
  "name": "Bluepeak Software Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2012-05-17",
  "status": "Amalgamated",
  "capital": 16300000
 },
 {
  "number": "U78052DL2020PTC108494",
  "name": "Bluepeak Electricals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2020-03-23",
  "status": "Active",
  "capital": 18400000
 },
 {
  "number": "U62464DL2024PLC108631",
  "name": "Nilgirica Agro India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2024-10-16",
  "status": "Strike Off",
  "capital": 23200000
 },
 {
  "number": "U57420DL2017PLC108768",
  "name": "Nilgirica Healthcare India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2017-08-19",
  "status": "Active",
  "capital": 23500000
 },
 {
  "number": "U84305KL1999PLC108905",
  "name": "Aarohan Packaging India Limited",
  "old": "",
  "state": "Kerala",
  "date": "1999-08-08",
  "status": "Active",
  "capital": 18500000
 },
 {
  "number": "U85803TG1991PTC109042",
  "name": "Nilgirica Packaging Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1991-05-18",
  "status": "Strike Off",
  "capital": 39200000
 },
 {
  "number": "U68991MH2022PTC109179",
  "name": "Tarangini Infra Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2022-02-22",
  "status": "Active",
  "capital": 4700000
 },
 {
  "number": "U49984TG2022PTC109316",
  "name": "Vasundhra Chemicals Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2022-04-24",
  "status": "Active",
  "capital": 24200000
 },
 {
  "number": "U83705RJ2001PTC109453",
  "name": "Zephyrus Infra India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2001-03-01",
  "status": "Amalgamated",
  "capital": 15400000
 },
 {
  "number": "U76544GJ1992PTC109590",
  "name": "Tarangini Agro India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1992-06-16",
  "status": "Active",
  "capital": 47900000
 },
 {
  "number": "U68945UP1997PTC109727",
  "name": "Devgiri Agro Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1997-02-19",
  "status": "Active",
  "capital": 12900000
 },
 {
  "number": "U93631MH2005PTC109864",
  "name": "Devgiri Textiles Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2005-01-17",
  "status": "Active",
  "capital": 15100000
 },
 {
  "number": "U56357KL2023PTC110001",
  "name": "Udayan Electricals India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2023-03-26",
  "status": "Active",
  "capital": 33000000
 },
 {
  "number": "U45539WB2009PTC110138",
  "name": "Manthan Trading Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2009-09-05",
  "status": "Strike Off",
  "capital": 44400000
 },
 {
  "number": "U63757MH1997PTC110275",
  "name": "Zephyrus Chemicals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1997-04-22",
  "status": "Active",
  "capital": 27200000
 },
 {
  "number": "U52577TN2024PLC110412",
  "name": "Kaveriya Electricals Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2024-12-17",
  "status": "Active",
  "capital": 48200000
 },
 {
  "number": "U91852TN2008PTC110549",
  "name": "Sahyadriya Trading India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2008-09-26",
  "status": "Active",
  "capital": 16200000
 },
 {
  "number": "U25393KL2019PTC110686",
  "name": "Indrayani Chemicals India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2019-08-28",
  "status": "Active",
  "capital": 49000000
 },
 {
  "number": "U41446RJ1996PTC110823",
  "name": "Bluepeak Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1996-11-06",
  "status": "Amalgamated",
  "capital": 32900000
 },
 {
  "number": "U82246UP1986PTC110960",
  "name": "Chandika Infra Private Limited",
  "old": "Vasundhra Trading Private Limited",
  "state": "Uttar Pradesh",
  "date": "1986-11-10",
  "status": "Amalgamated",
  "capital": 35400000
 },
 {
  "number": "U33639UP1993PTC111097",
  "name": "Aarohan Steels Private Limited",
  "old": "Parvatiya Logistics Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1993-11-02",
  "status": "Active",
  "capital": 31800000
 },
 {
  "number": "U29020RJ1998PTC111234",
  "name": "Sahyadriya Healthcare Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1998-09-09",
  "status": "Under Liquidation",
  "capital": 45900000
 },
 {
  "number": "U67470KL2012PTC111371",
  "name": "Girnar Infra Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2012-06-22",
  "status": "Active",
  "capital": 29800000
 },
 {
  "number": "U99971RJ1991PLC111508",
  "name": "Udayan Packaging Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1991-08-16",
  "status": "Under Liquidation",
  "capital": 47600000
 },
 {
  "number": "U72092WB2015PTC111645",
  "name": "Parvatiya Agro Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2015-07-04",
  "status": "Amalgamated",
  "capital": 29600000
 },
 {
  "number": "U57887TG1997PTC111782",
  "name": "Udayan Textiles India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1997-03-01",
  "status": "Active",
  "capital": 36500000
 },
 {
  "number": "U71593WB2006PTC111919",
  "name": "Harbourly Foods Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2006-12-07",
  "status": "Active",
  "capital": 1800000
 },
 {
  "number": "U45582DL2000PTC112056",
  "name": "Orchidale Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2000-12-23",
  "status": "Strike Off",
  "capital": 24900000
 },
 {
  "number": "U18201KL2015PLC112193",
  "name": "Quillon Trading Limited",
  "old": "",
  "state": "Kerala",
  "date": "2015-10-06",
  "status": "Active",
  "capital": 7800000
 },
 {
  "number": "U79530TN2001PTC112330",
  "name": "Chandika Agro Private Limited",
  "old": "Parvatiya Agro Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2001-01-01",
  "status": "Active",
  "capital": 17700000
 },
 {
  "number": "U70611TG2018PTC112467",
  "name": "Jaldhara Logistics Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2018-04-19",
  "status": "Active",
  "capital": 38100000
 },
 {
  "number": "U97677WB2009PTC112604",
  "name": "Quillon Healthcare Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2009-10-22",
  "status": "Active",
  "capital": 20600000
 },
 {
  "number": "U48857TN2005PTC112741",
  "name": "Vasundhra Chemicals Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2005-09-16",
  "status": "Active",
  "capital": 45100000
 },
 {
  "number": "U43645GJ2005PLC112878",
  "name": "Yashodeep Agro India Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2005-10-10",
  "status": "Active",
  "capital": 31200000
 },
 {
  "number": "U73449RJ2021PTC113015",
  "name": "Chandika Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2021-11-18",
  "status": "Amalgamated",
  "capital": 27600000
 },
 {
  "number": "U74676WB2022PTC113152",
  "name": "Aarohan Chemicals India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2022-11-05",
  "status": "Active",
  "capital": 1400000
 },
 {
  "number": "U14745KA2000PTC113289",
  "name": "Vasundhra Electricals India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2000-09-12",
  "status": "Amalgamated",
  "capital": 43600000
 },
 {
  "number": "U21321UP1986PTC113426",
  "name": "Lotusfield Trading Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1986-04-24",
  "status": "Active",
  "capital": 22700000
 },
 {
  "number": "U63084KA1992PTC113563",
  "name": "Devgiri Textiles Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1992-04-24",
  "status": "Active",
  "capital": 28800000
 },
 {
  "number": "U10581WB2014PLC113700",
  "name": "Westbrooke Trading Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2014-12-21",
  "status": "Active",
  "capital": 39100000
 },
 {
  "number": "U44247WB2021PTC113837",
  "name": "Lotusfield Trading Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2021-06-20",
  "status": "Active",
  "capital": 28300000
 },
 {
  "number": "U67404TN1997PTC113974",
  "name": "Manthan Infra Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1997-11-15",
  "status": "Active",
  "capital": 19700000
 },
 {
  "number": "U45760DL1987PTC114111",
  "name": "Yashodeep Packaging Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1987-05-11",
  "status": "Active",
  "capital": 16600000
 },
 {
  "number": "U42967DL2009PTC114248",
  "name": "Kaveriya Infra India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2009-10-13",
  "status": "Active",
  "capital": 31700000
 },
 {
  "number": "U42723KL2017PTC114385",
  "name": "Westbrooke Foods Private Limited",
  "old": "Vasundhra Healthcare Private Limited",
  "state": "Kerala",
  "date": "2017-03-23",
  "status": "Active",
  "capital": 16500000
 },
 {
  "number": "U79184TG2002PLC114522",
  "name": "Parvatiya Healthcare Limited",
  "old": "",
  "state": "Telangana",
  "date": "2002-07-26",
  "status": "Under Liquidation",
  "capital": 46000000
 },
 {
  "number": "U35672MH2006PTC114659",
  "name": "Harbourly Electricals India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2006-08-01",
  "status": "Active",
  "capital": 16200000
 },
 {
  "number": "U23118KA1990PLC114796",
  "name": "Harbourly Trading Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1990-03-17",
  "status": "Active",
  "capital": 8200000
 },
 {
  "number": "U42594TN2009PTC114933",
  "name": "Everline Healthcare Private Limited",
  "old": "Manthan Steels Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2009-03-25",
  "status": "Amalgamated",
  "capital": 48100000
 },
 {
  "number": "U51154UP1988PLC115070",
  "name": "Orchidale Chemicals Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1988-08-23",
  "status": "Active",
  "capital": 12500000
 },
 {
  "number": "U95186RJ1992PTC115207",
  "name": "Tarangini Foods Private Limited",
  "old": "Lotusfield Healthcare Pvt Ltd",
  "state": "Rajasthan",
  "date": "1992-11-03",
  "status": "Active",
  "capital": 7300000
 },
 {
  "number": "U47588MH2011PTC115344",
  "name": "Westbrooke Electricals India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-12-02",
  "status": "Active",
  "capital": 39700000
 },
 {
  "number": "U98412WB1992PTC115481",
  "name": "Parvatiya Steels Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1992-04-23",
  "status": "Active",
  "capital": 33100000
 },
 {
  "number": "U38706TN2009PLC115618",
  "name": "Zephyrus Electricals Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2009-01-01",
  "status": "Strike Off",
  "capital": 10300000
 },
 {
  "number": "U36166RJ1988PTC115755",
  "name": "Jaldhara Infra (India) Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1988-11-11",
  "status": "Under Liquidation",
  "capital": 2500000
 },
 {
  "number": "U97647KA2016PTC115892",
  "name": "Quillon Healthcare Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2016-05-07",
  "status": "Strike Off",
  "capital": 1100000
 },
 {
  "number": "U42433UP1990PTC116029",
  "name": "Orchidale Foods Private Limited",
  "old": "Devgiri Software Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1990-05-09",
  "status": "Under Liquidation",
  "capital": 8400000
 },
 {
  "number": "U97378DL2011PLC116166",
  "name": "Parvatiya Infra Limited",
  "old": "",
  "state": "Delhi",
  "date": "2011-07-10",
  "status": "Active",
  "capital": 16000000
 },
 {
  "number": "U52469TN2007PTC116303",
  "name": "Devgiri Chemicals Private Limited",
  "old": "Udayan Chemicals Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2007-07-28",
  "status": "Active",
  "capital": 24000000
 },
 {
  "number": "U37930UP2024PTC116440",
  "name": "Orchidale Software Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2024-11-20",
  "status": "Active",
  "capital": 10600000
 },
 {
  "number": "U69598RJ2010PLC116577",
  "name": "Parvatiya Infra Limited",
  "old": "Lotusfield Packaging Limited",
  "state": "Rajasthan",
  "date": "2010-09-13",
  "status": "Active",
  "capital": 19000000
 },
 {
  "number": "U11129GJ2002PTC116714",
  "name": "Orchidale Textiles Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2002-12-19",
  "status": "Active",
  "capital": 29300000
 },
 {
  "number": "U47294WB2019PTC116851",
  "name": "Vasundhra Foods India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2019-02-25",
  "status": "Under Liquidation",
  "capital": 38900000
 },
 {
  "number": "U99924WB1995PTC116988",
  "name": "Devgiri Infra Private Limited",
  "old": "Rangoliya Chemicals Pvt Ltd",
  "state": "West Bengal",
  "date": "1995-06-04",
  "status": "Active",
  "capital": 37500000
 },
 {
  "number": "U50278KA2022PLC117125",
  "name": "Girnar Chemicals Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2022-03-01",
  "status": "Active",
  "capital": 28000000
 },
 {
  "number": "U29988TG1989PTC117262",
  "name": "Girnar Healthcare Private Limited",
  "old": "Tarangini Healthcare Pvt Ltd",
  "state": "Telangana",
  "date": "1989-05-06",
  "status": "Active",
  "capital": 43700000
 },
 {
  "number": "U14443RJ2010PLC117399",
  "name": "Falconry Chemicals Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2010-07-10",
  "status": "Active",
  "capital": 15500000
 },
 {
  "number": "U69439KL2013PTC117536",
  "name": "Vasundhra Healthcare Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2013-07-28",
  "status": "Under Liquidation",
  "capital": 20200000
 },
 {
  "number": "U98838TN2007PTC117673",
  "name": "Manthan Agro Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2007-02-06",
  "status": "Amalgamated",
  "capital": 14400000
 },
 {
  "number": "U85502WB1985PTC117810",
  "name": "Parvatiya Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1985-07-04",
  "status": "Active",
  "capital": 12200000
 },
 {
  "number": "U94447TG1988PTC117947",
  "name": "Everline Infra (India) Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1988-02-10",
  "status": "Active",
  "capital": 46800000
 },
 {
  "number": "U70670WB2013PTC118084",
  "name": "Quillon Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2013-08-02",
  "status": "Active",
  "capital": 38700000
 },
 {
  "number": "U62601MH2000PLC118221",
  "name": "Devgiri Textiles India Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2000-04-26",
  "status": "Active",
  "capital": 26800000
 },
 {
  "number": "U91605KA2002PTC118358",
  "name": "Devgiri Logistics India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2002-10-20",
  "status": "Active",
  "capital": 4400000
 },
 {
  "number": "U38150KA2014PTC118495",
  "name": "Harbourly Steels Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2014-12-10",
  "status": "Amalgamated",
  "capital": 24800000
 },
 {
  "number": "U37990DL2004PTC118632",
  "name": "Lotusfield Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2004-11-15",
  "status": "Amalgamated",
  "capital": 33600000
 },
 {
  "number": "U47141KL1986PTC118769",
  "name": "Zephyrus Trading Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1986-09-20",
  "status": "Strike Off",
  "capital": 44200000
 },
 {
  "number": "U48159TN2008PTC118906",
  "name": "Westbrooke Steels Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2008-05-25",
  "status": "Under Liquidation",
  "capital": 41100000
 },
 {
  "number": "U26690KA2015PTC119043",
  "name": "Manthan Software India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2015-06-21",
  "status": "Active",
  "capital": 26300000
 },
 {
  "number": "U71546RJ2001PTC119180",
  "name": "Harbourly Steels Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2001-03-08",
  "status": "Amalgamated",
  "capital": 7800000
 },
 {
  "number": "U49748UP2014PTC119317",
  "name": "Girnar Steels India Private Limited",
  "old": "Vasundhra Textiles Private Limited",
  "state": "Uttar Pradesh",
  "date": "2014-08-19",
  "status": "Strike Off",
  "capital": 40100000
 },
 {
  "number": "U92234UP1995PLC119454",
  "name": "Harbourly Healthcare India Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1995-07-26",
  "status": "Active",
  "capital": 28000000
 },
 {
  "number": "U48518UP2016PTC119591",
  "name": "Manthan Foods India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2016-01-22",
  "status": "Active",
  "capital": 700000
 },
 {
  "number": "U36884MH2011PTC119728",
  "name": "Nilgirica Agro Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-03-10",
  "status": "Under Liquidation",
  "capital": 39000000
 },
 {
  "number": "U55338UP1985PTC119865",
  "name": "Udayan Electricals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1985-03-01",
  "status": "Active",
  "capital": 27600000
 },
 {
  "number": "U86183KA1989PTC120002",
  "name": "Falconry Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1989-12-20",
  "status": "Active",
  "capital": 8000000
 },
 {
  "number": "U63994GJ2001PTC120139",
  "name": "Tarangini Chemicals (India) Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2001-07-15",
  "status": "Active",
  "capital": 31200000
 },
 {
  "number": "U41329DL1998PTC120276",
  "name": "Tarangini Electricals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1998-09-05",
  "status": "Active",
  "capital": 29300000
 },
 {
  "number": "U98966KA1996PLC120413",
  "name": "Yashodeep Chemicals Limited",
  "old": "Parvatiya Healthcare Limited",
  "state": "Karnataka",
  "date": "1996-02-01",
  "status": "Strike Off",
  "capital": 35000000
 },
 {
  "number": "U51131TN2014PTC120550",
  "name": "Devgiri Infra India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2014-05-09",
  "status": "Under Liquidation",
  "capital": 37800000
 },
 {
  "number": "U34244WB2018PTC120687",
  "name": "Zephyrus Packaging India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2018-10-07",
  "status": "Active",
  "capital": 26800000
 },
 {
  "number": "U33420WB1989PTC120824",
  "name": "Westbrooke Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1989-12-26",
  "status": "Active",
  "capital": 6200000
 },
 {
  "number": "U73577KL2009PTC120961",
  "name": "Tarangini Chemicals (India) Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2009-04-28",
  "status": "Active",
  "capital": 19800000
 },
 {
  "number": "U42261UP1988PTC121098",
  "name": "Everline Logistics Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1988-09-18",
  "status": "Strike Off",
  "capital": 9300000
 },
 {
  "number": "U42415TG2017PTC121235",
  "name": "Westbrooke Packaging Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2017-05-03",
  "status": "Strike Off",
  "capital": 28600000
 },
 {
  "number": "U69098MH2014PTC121372",
  "name": "Rangoliya Chemicals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2014-10-01",
  "status": "Active",
  "capital": 19700000
 },
 {
  "number": "U22407TN1988PTC121509",
  "name": "Devgiri Logistics Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1988-09-04",
  "status": "Strike Off",
  "capital": 34900000
 },
 {
  "number": "U15596KL1997PTC121646",
  "name": "Orchidale Infra Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1997-06-08",
  "status": "Active",
  "capital": 20300000
 },
 {
  "number": "U53661WB1995PLC121783",
  "name": "Harbourly Electricals India Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1995-11-01",
  "status": "Active",
  "capital": 3900000
 },
 {
  "number": "U42897KA2013PTC121920",
  "name": "Falconry Logistics Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2013-08-28",
  "status": "Active",
  "capital": 24200000
 },
 {
  "number": "U70324KL1998PTC122057",
  "name": "Manthan Infra Private Limited",
  "old": "Quillon Trading Pvt Ltd",
  "state": "Kerala",
  "date": "1998-12-12",
  "status": "Active",
  "capital": 27200000
 },
 {
  "number": "U86838GJ2023PLC122194",
  "name": "Kaveriya Foods Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2023-11-07",
  "status": "Under Liquidation",
  "capital": 14600000
 },
 {
  "number": "U97758MH2006PTC122331",
  "name": "Devgiri Chemicals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2006-09-27",
  "status": "Amalgamated",
  "capital": 34400000
 },
 {
  "number": "U89543RJ2020PTC122468",
  "name": "Nilgirica Electricals Private Limited",
  "old": "Nilgirica Foods Private Limited",
  "state": "Rajasthan",
  "date": "2020-08-13",
  "status": "Active",
  "capital": 42900000
 },
 {
  "number": "U58154GJ2000PTC122605",
  "name": "Lotusfield Electricals Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2000-09-27",
  "status": "Under Liquidation",
  "capital": 6900000
 },
 {
  "number": "U37376DL1997PTC122742",
  "name": "Parvatiya Healthcare Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1997-11-28",
  "status": "Under Liquidation",
  "capital": 17200000
 },
 {
  "number": "U82332DL2012PLC122879",
  "name": "Yashodeep Infra India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2012-01-23",
  "status": "Active",
  "capital": 1600000
 },
 {
  "number": "U51297DL1992PTC123016",
  "name": "Manthan Software India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1992-05-17",
  "status": "Active",
  "capital": 38600000
 },
 {
  "number": "U58233WB1995PTC123153",
  "name": "Yashodeep Agro India Private Limited",
  "old": "Rangoliya Packaging Private Limited",
  "state": "West Bengal",
  "date": "1995-08-23",
  "status": "Strike Off",
  "capital": 23900000
 },
 {
  "number": "U79644KL2024PLC123290",
  "name": "Tarangini Foods Limited",
  "old": "",
  "state": "Kerala",
  "date": "2024-11-15",
  "status": "Strike Off",
  "capital": 48700000
 },
 {
  "number": "U63509RJ2008PTC123427",
  "name": "Aarohan Infra India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2008-06-17",
  "status": "Strike Off",
  "capital": 30000000
 },
 {
  "number": "U66670GJ2020PTC123564",
  "name": "Jaldhara Infra India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2020-06-02",
  "status": "Strike Off",
  "capital": 3400000
 },
 {
  "number": "U37212GJ2018PTC123701",
  "name": "Vasundhra Infra (India) Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2018-06-27",
  "status": "Strike Off",
  "capital": 15900000
 },
 {
  "number": "U61216RJ2020PTC123838",
  "name": "Udayan Packaging Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2020-10-27",
  "status": "Active",
  "capital": 6800000
 },
 {
  "number": "U33306WB1994PTC123975",
  "name": "Jaldhara Foods India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1994-06-07",
  "status": "Amalgamated",
  "capital": 26300000
 },
 {
  "number": "U26090DL2003PTC124112",
  "name": "Aarohan Foods Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2003-08-10",
  "status": "Under Liquidation",
  "capital": 5000000
 },
 {
  "number": "U33442TG2006PLC124249",
  "name": "Falconry Steels Limited",
  "old": "",
  "state": "Telangana",
  "date": "2006-05-24",
  "status": "Strike Off",
  "capital": 36500000
 },
 {
  "number": "U94287MH2006PTC124386",
  "name": "Orchidale Agro Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2006-12-07",
  "status": "Under Liquidation",
  "capital": 2700000
 },
 {
  "number": "U29338KA2014PTC124523",
  "name": "Zephyrus Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2014-09-15",
  "status": "Active",
  "capital": 36000000
 },
 {
  "number": "U62177TG1996PTC124660",
  "name": "Aarohan Agro Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1996-08-06",
  "status": "Amalgamated",
  "capital": 9400000
 },
 {
  "number": "U38073MH1994PTC124797",
  "name": "Lotusfield Software Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1994-09-20",
  "status": "Active",
  "capital": 3000000
 },
 {
  "number": "U32504WB1995PTC124934",
  "name": "Parvatiya Infra Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1995-08-24",
  "status": "Strike Off",
  "capital": 38700000
 },
 {
  "number": "U84883GJ2013PLC125071",
  "name": "Aarohan Agro Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2013-06-10",
  "status": "Strike Off",
  "capital": 21400000
 },
 {
  "number": "U10324KL2021PTC125208",
  "name": "Vasundhra Software Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2021-10-14",
  "status": "Amalgamated",
  "capital": 6000000
 },
 {
  "number": "U95995MH2011PTC125345",
  "name": "Lotusfield Textiles India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-02-11",
  "status": "Under Liquidation",
  "capital": 49200000
 },
 {
  "number": "U57268TN2013PTC125482",
  "name": "Nilgirica Infra Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2013-02-18",
  "status": "Active",
  "capital": 30000000
 },
 {
  "number": "U87127GJ2011PTC125619",
  "name": "Indrayani Trading Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2011-03-25",
  "status": "Under Liquidation",
  "capital": 25400000
 },
 {
  "number": "U36240MH2012PTC125756",
  "name": "Manthan Logistics Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2012-01-07",
  "status": "Amalgamated",
  "capital": 12900000
 },
 {
  "number": "U48034WB2011PTC125893",
  "name": "Harbourly Chemicals India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2011-10-10",
  "status": "Active",
  "capital": 29400000
 },
 {
  "number": "U18346GJ2013PTC126030",
  "name": "Nilgirica Agro India Private Limited",
  "old": "Jaldhara Healthcare Private Limited",
  "state": "Gujarat",
  "date": "2013-03-07",
  "status": "Amalgamated",
  "capital": 34600000
 },
 {
  "number": "U66016DL1992PTC126167",
  "name": "Tarangini Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1992-09-01",
  "status": "Active",
  "capital": 19800000
 },
 {
  "number": "U84112MH2011PTC126304",
  "name": "Everline Software India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-11-04",
  "status": "Active",
  "capital": 12600000
 },
 {
  "number": "U26831RJ2022PTC126441",
  "name": "Bluepeak Software India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2022-04-19",
  "status": "Strike Off",
  "capital": 3400000
 },
 {
  "number": "U90022DL2017PTC126578",
  "name": "Lotusfield Healthcare Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2017-12-07",
  "status": "Strike Off",
  "capital": 39200000
 },
 {
  "number": "U20269DL1985PTC126715",
  "name": "Yashodeep Agro Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1985-12-15",
  "status": "Active",
  "capital": 46700000
 },
 {
  "number": "U26088TG2021PTC126852",
  "name": "Bluepeak Healthcare Private Limited",
  "old": "Everline Steels Private Limited",
  "state": "Telangana",
  "date": "2021-01-07",
  "status": "Active",
  "capital": 15800000
 },
 {
  "number": "U80135RJ2020PTC126989",
  "name": "Sahyadriya Trading Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2020-09-17",
  "status": "Amalgamated",
  "capital": 17800000
 },
 {
  "number": "U23730KA2011PTC127126",
  "name": "Devgiri Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2011-02-04",
  "status": "Strike Off",
  "capital": 13900000
 },
 {
  "number": "U99784MH2000PTC127263",
  "name": "Yashodeep Chemicals India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2000-01-25",
  "status": "Under Liquidation",
  "capital": 33600000
 },
 {
  "number": "U62781DL1993PTC127400",
  "name": "Rangoliya Logistics Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1993-10-02",
  "status": "Active",
  "capital": 37400000
 },
 {
  "number": "U88242GJ1997PTC127537",
  "name": "Yashodeep Packaging Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1997-10-19",
  "status": "Active",
  "capital": 22800000
 },
 {
  "number": "U50539TG2009PTC127674",
  "name": "Rangoliya Healthcare India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2009-04-20",
  "status": "Under Liquidation",
  "capital": 4500000
 },
 {
  "number": "U96072WB1993PTC127811",
  "name": "Westbrooke Infra Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1993-05-13",
  "status": "Active",
  "capital": 45000000
 },
 {
  "number": "U24017WB2005PTC127948",
  "name": "Jaldhara Trading Private Limited",
  "old": "Indrayani Healthcare Private Limited",
  "state": "West Bengal",
  "date": "2005-06-16",
  "status": "Active",
  "capital": 33700000
 },
 {
  "number": "U24501GJ2001PTC128085",
  "name": "Parvatiya Foods India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2001-11-26",
  "status": "Active",
  "capital": 40500000
 },
 {
  "number": "U49277UP1986PTC128222",
  "name": "Sahyadriya Infra India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1986-07-23",
  "status": "Active",
  "capital": 19700000
 },
 {
  "number": "U90388TN1995PTC128359",
  "name": "Indrayani Agro Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1995-07-19",
  "status": "Active",
  "capital": 38600000
 },
 {
  "number": "U97771WB2000PTC128496",
  "name": "Bluepeak Trading Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2000-01-10",
  "status": "Under Liquidation",
  "capital": 12200000
 },
 {
  "number": "U15982MH2003PTC128633",
  "name": "Devgiri Trading Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2003-04-15",
  "status": "Under Liquidation",
  "capital": 21200000
 },
 {
  "number": "U23979UP2017PTC128770",
  "name": "Indrayani Healthcare India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2017-03-11",
  "status": "Amalgamated",
  "capital": 27200000
 },
 {
  "number": "U69587KA1997PTC128907",
  "name": "Girnar Chemicals India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1997-12-15",
  "status": "Active",
  "capital": 37700000
 },
 {
  "number": "U97471DL1989PTC129044",
  "name": "Kaveriya Packaging India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1989-02-20",
  "status": "Under Liquidation",
  "capital": 26200000
 },
 {
  "number": "U93599UP2012PTC129181",
  "name": "Orchidale Electricals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2012-04-19",
  "status": "Strike Off",
  "capital": 19500000
 },
 {
  "number": "U19826UP2022PTC129318",
  "name": "Aarohan Logistics Private Limited",
  "old": "Westbrooke Healthcare Private Limited",
  "state": "Uttar Pradesh",
  "date": "2022-07-18",
  "status": "Amalgamated",
  "capital": 200000
 },
 {
  "number": "U17727GJ1991PTC129455",
  "name": "Indrayani Textiles Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1991-04-12",
  "status": "Active",
  "capital": 7400000
 },
 {
  "number": "U50182KA1985PTC129592",
  "name": "Kaveriya Trading Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1985-04-04",
  "status": "Strike Off",
  "capital": 14300000
 },
 {
  "number": "U73435TN2002PTC129729",
  "name": "Bluepeak Foods Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2002-03-11",
  "status": "Active",
  "capital": 27400000
 },
 {
  "number": "U60537GJ1991PTC129866",
  "name": "Sahyadriya Packaging India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1991-01-04",
  "status": "Strike Off",
  "capital": 37500000
 },
 {
  "number": "U35784DL2016PTC130003",
  "name": "Quillon Agro Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2016-06-15",
  "status": "Under Liquidation",
  "capital": 20600000
 },
 {
  "number": "U94503KA2024PTC130140",
  "name": "Zephyrus Healthcare Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2024-12-16",
  "status": "Active",
  "capital": 41000000
 },
 {
  "number": "U56060KL2000PTC130277",
  "name": "Manthan Textiles India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2000-01-02",
  "status": "Amalgamated",
  "capital": 21100000
 },
 {
  "number": "U32060KA1993PTC130414",
  "name": "Parvatiya Trading Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1993-05-17",
  "status": "Strike Off",
  "capital": 4000000
 },
 {
  "number": "U11134TN2000PTC130551",
  "name": "Westbrooke Textiles Private Limited",
  "old": "Quillon Packaging Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2000-05-18",
  "status": "Active",
  "capital": 21100000
 },
 {
  "number": "U26723RJ1993PLC130688",
  "name": "Indrayani Chemicals India Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1993-03-06",
  "status": "Amalgamated",
  "capital": 29800000
 },
 {
  "number": "U29132KA2018PTC130825",
  "name": "Vasundhra Electricals India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2018-02-28",
  "status": "Active",
  "capital": 48600000
 },
 {
  "number": "U13967KL2020PTC130962",
  "name": "Indrayani Electricals India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2020-11-17",
  "status": "Active",
  "capital": 13100000
 },
 {
  "number": "U71977RJ1991PTC131099",
  "name": "Indrayani Trading Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1991-03-12",
  "status": "Under Liquidation",
  "capital": 15300000
 },
 {
  "number": "U42179MH2013PTC131236",
  "name": "Sahyadriya Steels Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2013-06-08",
  "status": "Strike Off",
  "capital": 43800000
 },
 {
  "number": "U59778KL1992PTC131373",
  "name": "Udayan Chemicals Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1992-05-24",
  "status": "Amalgamated",
  "capital": 49900000
 },
 {
  "number": "U59293TG2008PTC131510",
  "name": "Quillon Steels India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2008-09-07",
  "status": "Active",
  "capital": 29300000
 },
 {
  "number": "U92931MH1996PTC131647",
  "name": "Vasundhra Packaging Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1996-02-17",
  "status": "Active",
  "capital": 18900000
 },
 {
  "number": "U87799RJ2020PLC131784",
  "name": "Girnar Steels Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2020-12-11",
  "status": "Strike Off",
  "capital": 4900000
 },
 {
  "number": "U27176KA1989PTC131921",
  "name": "Girnar Textiles India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1989-08-20",
  "status": "Active",
  "capital": 39300000
 },
 {
  "number": "U68183UP1994PTC132058",
  "name": "Jaldhara Healthcare Private Limited",
  "old": "Indrayani Trading Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1994-07-07",
  "status": "Active",
  "capital": 35600000
 },
 {
  "number": "U16838UP1988PTC132195",
  "name": "Quillon Infra Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1988-12-17",
  "status": "Amalgamated",
  "capital": 8300000
 },
 {
  "number": "U15437KA2015PLC132332",
  "name": "Everline Steels Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2015-03-21",
  "status": "Under Liquidation",
  "capital": 2900000
 },
 {
  "number": "U70026RJ2018PTC132469",
  "name": "Manthan Trading India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2018-03-18",
  "status": "Active",
  "capital": 28900000
 },
 {
  "number": "U30342KA2021PTC132606",
  "name": "Harbourly Chemicals India Private Limited",
  "old": "Jaldhara Software Private Limited",
  "state": "Karnataka",
  "date": "2021-04-08",
  "status": "Active",
  "capital": 32400000
 },
 {
  "number": "U21607TG1997PTC132743",
  "name": "Parvatiya Packaging Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1997-10-23",
  "status": "Under Liquidation",
  "capital": 47700000
 },
 {
  "number": "U14877WB2011PTC132880",
  "name": "Everline Electricals India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2011-02-05",
  "status": "Amalgamated",
  "capital": 27500000
 },
 {
  "number": "U11172GJ2007PLC133017",
  "name": "Jaldhara Packaging India Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2007-01-27",
  "status": "Active",
  "capital": 3100000
 },
 {
  "number": "U93600GJ1999PTC133154",
  "name": "Devgiri Textiles Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1999-04-25",
  "status": "Amalgamated",
  "capital": 25500000
 },
 {
  "number": "U24354DL2019PTC133291",
  "name": "Vasundhra Chemicals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2019-01-15",
  "status": "Active",
  "capital": 41000000
 },
 {
  "number": "U15661DL1994PTC133428",
  "name": "Orchidale Infra Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1994-06-17",
  "status": "Strike Off",
  "capital": 5300000
 },
 {
  "number": "U27749GJ2000PTC133565",
  "name": "Aarohan Software Private Limited",
  "old": "Udayan Agro Private Limited",
  "state": "Gujarat",
  "date": "2000-11-13",
  "status": "Strike Off",
  "capital": 10900000
 },
 {
  "number": "U48354KA2018PTC133702",
  "name": "Lotusfield Packaging Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2018-04-01",
  "status": "Active",
  "capital": 6200000
 },
 {
  "number": "U51717DL2009PTC133839",
  "name": "Jaldhara Agro India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2009-05-10",
  "status": "Active",
  "capital": 29400000
 },
 {
  "number": "U86918MH2013PTC133976",
  "name": "Jaldhara Agro Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2013-05-11",
  "status": "Under Liquidation",
  "capital": 27500000
 },
 {
  "number": "U17533GJ2012PLC134113",
  "name": "Yashodeep Packaging Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2012-09-25",
  "status": "Active",
  "capital": 12800000
 },
 {
  "number": "U94425RJ1996PTC134250",
  "name": "Jaldhara Infra Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1996-02-07",
  "status": "Under Liquidation",
  "capital": 24700000
 },
 {
  "number": "U27588WB2018PTC134387",
  "name": "Kaveriya Chemicals Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2018-09-04",
  "status": "Active",
  "capital": 8900000
 },
 {
  "number": "U25695RJ1996PTC134524",
  "name": "Manthan Healthcare Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1996-12-19",
  "status": "Active",
  "capital": 7400000
 },
 {
  "number": "U32248DL2004PLC134661",
  "name": "Devgiri Trading Limited",
  "old": "",
  "state": "Delhi",
  "date": "2004-06-24",
  "status": "Active",
  "capital": 24100000
 },
 {
  "number": "U38652MH2013PTC134798",
  "name": "Parvatiya Textiles India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2013-10-26",
  "status": "Strike Off",
  "capital": 200000
 },
 {
  "number": "U77445KL2011PTC134935",
  "name": "Parvatiya Trading Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2011-10-19",
  "status": "Amalgamated",
  "capital": 24300000
 },
 {
  "number": "U87942KA2007PLC135072",
  "name": "Harbourly Textiles India Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2007-05-12",
  "status": "Active",
  "capital": 5300000
 },
 {
  "number": "U12898WB2018PTC135209",
  "name": "Girnar Agro India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2018-09-02",
  "status": "Active",
  "capital": 34100000
 },
 {
  "number": "U35128RJ1992PTC135346",
  "name": "Jaldhara Infra Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1992-11-05",
  "status": "Active",
  "capital": 35400000
 },
 {
  "number": "U67246MH2007PTC135483",
  "name": "Aarohan Agro Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2007-06-20",
  "status": "Active",
  "capital": 13900000
 },
 {
  "number": "U70639DL1991PTC135620",
  "name": "Kaveriya Chemicals India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1991-06-21",
  "status": "Under Liquidation",
  "capital": 19800000
 },
 {
  "number": "U90039GJ1989PTC135757",
  "name": "Kaveriya Software Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1989-03-18",
  "status": "Amalgamated",
  "capital": 23100000
 },
 {
  "number": "U17167UP2001PTC135894",
  "name": "Tarangini Packaging Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2001-10-25",
  "status": "Amalgamated",
  "capital": 1400000
 },
 {
  "number": "U58578KA1989PTC136031",
  "name": "Devgiri Software Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1989-09-02",
  "status": "Under Liquidation",
  "capital": 39300000
 },
 {
  "number": "U13933MH1991PLC136168",
  "name": "Harbourly Logistics Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1991-06-14",
  "status": "Amalgamated",
  "capital": 2800000
 },
 {
  "number": "U27117GJ2000PLC136305",
  "name": "Everline Packaging India Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2000-06-09",
  "status": "Active",
  "capital": 48600000
 },
 {
  "number": "U64181TN2000PTC136442",
  "name": "Orchidale Agro Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2000-10-01",
  "status": "Strike Off",
  "capital": 21100000
 },
 {
  "number": "U98761KA1993PTC136579",
  "name": "Rangoliya Logistics Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1993-01-09",
  "status": "Under Liquidation",
  "capital": 17000000
 },
 {
  "number": "U20733UP1987PTC136716",
  "name": "Quillon Agro Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1987-07-21",
  "status": "Under Liquidation",
  "capital": 12500000
 },
 {
  "number": "U83523UP2008PTC136853",
  "name": "Devgiri Agro Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2008-05-25",
  "status": "Active",
  "capital": 1500000
 },
 {
  "number": "U36867UP2001PLC136990",
  "name": "Udayan Healthcare Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2001-07-06",
  "status": "Active",
  "capital": 4000000
 },
 {
  "number": "U30482KA1988PTC137127",
  "name": "Zephyrus Software Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1988-02-06",
  "status": "Amalgamated",
  "capital": 3300000
 },
 {
  "number": "U90804TG1989PTC137264",
  "name": "Everline Chemicals Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1989-06-14",
  "status": "Active",
  "capital": 200000
 },
 {
  "number": "U96628UP2019PTC137401",
  "name": "Quillon Steels India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2019-09-20",
  "status": "Under Liquidation",
  "capital": 5100000
 },
 {
  "number": "U96459MH2012PTC137538",
  "name": "Zephyrus Infra Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2012-01-10",
  "status": "Active",
  "capital": 1600000
 },
 {
  "number": "U10105KL2018PLC137675",
  "name": "Manthan Logistics Limited",
  "old": "",
  "state": "Kerala",
  "date": "2018-02-17",
  "status": "Amalgamated",
  "capital": 30300000
 },
 {
  "number": "U80695UP2020PTC137812",
  "name": "Quillon Chemicals Private Limited",
  "old": "Tarangini Software Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "2020-11-03",
  "status": "Active",
  "capital": 400000
 },
 {
  "number": "U37497DL2000PTC137949",
  "name": "Lotusfield Chemicals India Private Limited",
  "old": "Parvatiya Packaging Private Limited",
  "state": "Delhi",
  "date": "2000-12-06",
  "status": "Under Liquidation",
  "capital": 15200000
 },
 {
  "number": "U73134KA1985PLC138086",
  "name": "Indrayani Logistics Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1985-01-20",
  "status": "Under Liquidation",
  "capital": 18700000
 },
 {
  "number": "U68150GJ2015PTC138223",
  "name": "Aarohan Electricals India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2015-09-05",
  "status": "Active",
  "capital": 15000000
 },
 {
  "number": "U86163MH2022PTC138360",
  "name": "Falconry Packaging Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2022-03-27",
  "status": "Active",
  "capital": 36900000
 },
 {
  "number": "U18229DL2008PLC138497",
  "name": "Lotusfield Trading India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2008-03-12",
  "status": "Active",
  "capital": 300000
 },
 {
  "number": "U25734RJ2017PTC138634",
  "name": "Kaveriya Textiles Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2017-02-19",
  "status": "Active",
  "capital": 10100000
 },
 {
  "number": "U53453DL2009PTC138771",
  "name": "Lotusfield Logistics India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2009-10-17",
  "status": "Amalgamated",
  "capital": 31800000
 },
 {
  "number": "U71451TN2007PTC138908",
  "name": "Vasundhra Steels Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2007-01-12",
  "status": "Active",
  "capital": 28200000
 },
 {
  "number": "U17836GJ2005PTC139045",
  "name": "Harbourly Software Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2005-01-11",
  "status": "Active",
  "capital": 31800000
 },
 {
  "number": "U53223KL1998PTC139182",
  "name": "Girnar Software Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1998-12-23",
  "status": "Strike Off",
  "capital": 11500000
 },
 {
  "number": "U63063RJ2001PTC139319",
  "name": "Tarangini Software Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2001-11-25",
  "status": "Strike Off",
  "capital": 12300000
 },
 {
  "number": "U56965RJ2019PTC139456",
  "name": "Bluepeak Textiles Private Limited",
  "old": "Udayan Textiles Private Limited",
  "state": "Rajasthan",
  "date": "2019-11-04",
  "status": "Active",
  "capital": 36100000
 },
 {
  "number": "U54287WB1991PTC139593",
  "name": "Indrayani Electricals Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1991-08-01",
  "status": "Active",
  "capital": 23400000
 },
 {
  "number": "U23400KL1986PTC139730",
  "name": "Westbrooke Packaging Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1986-10-27",
  "status": "Active",
  "capital": 24600000
 },
 {
  "number": "U58638TG1987PTC139867",
  "name": "Sahyadriya Foods Private Limited",
  "old": "Kaveriya Chemicals Private Limited",
  "state": "Telangana",
  "date": "1987-03-08",
  "status": "Strike Off",
  "capital": 33500000
 },
 {
  "number": "U49872DL1994PTC140004",
  "name": "Falconry Logistics India Private Limited",
  "old": "Girnar Chemicals Private Limited",
  "state": "Delhi",
  "date": "1994-06-28",
  "status": "Active",
  "capital": 43500000
 },
 {
  "number": "U21066DL2008PTC140141",
  "name": "Bluepeak Steels India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2008-07-17",
  "status": "Under Liquidation",
  "capital": 48300000
 },
 {
  "number": "U42886WB2002PTC140278",
  "name": "Chandika Packaging India Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2002-11-19",
  "status": "Under Liquidation",
  "capital": 48700000
 },
 {
  "number": "U59791RJ2022PTC140415",
  "name": "Parvatiya Software Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2022-06-09",
  "status": "Active",
  "capital": 36000000
 },
 {
  "number": "U54469UP2010PTC140552",
  "name": "Manthan Electricals India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2010-11-24",
  "status": "Under Liquidation",
  "capital": 41200000
 },
 {
  "number": "U85016WB1997PTC140689",
  "name": "Devgiri Packaging Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1997-10-02",
  "status": "Strike Off",
  "capital": 15000000
 },
 {
  "number": "U20628UP2023PTC140826",
  "name": "Quillon Electricals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2023-01-08",
  "status": "Under Liquidation",
  "capital": 10400000
 },
 {
  "number": "U81354KA2004PTC140963",
  "name": "Lotusfield Packaging Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2004-06-25",
  "status": "Amalgamated",
  "capital": 44000000
 },
 {
  "number": "U30258TG2003PTC141100",
  "name": "Girnar Foods India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2003-08-17",
  "status": "Active",
  "capital": 28700000
 },
 {
  "number": "U18004TN2023PTC141237",
  "name": "Girnar Infra Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2023-04-02",
  "status": "Under Liquidation",
  "capital": 14400000
 },
 {
  "number": "U92869KA2004PTC141374",
  "name": "Everline Steels India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2004-03-24",
  "status": "Active",
  "capital": 24400000
 },
 {
  "number": "U27698TG2006PTC141511",
  "name": "Chandika Agro Private Limited",
  "old": "Everline Trading Pvt Ltd",
  "state": "Telangana",
  "date": "2006-07-26",
  "status": "Under Liquidation",
  "capital": 6500000
 },
 {
  "number": "U88284RJ2019PTC141648",
  "name": "Quillon Chemicals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2019-04-13",
  "status": "Under Liquidation",
  "capital": 23300000
 },
 {
  "number": "U43669UP1991PTC141785",
  "name": "Everline Chemicals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1991-01-23",
  "status": "Amalgamated",
  "capital": 40600000
 },
 {
  "number": "U17190UP2011PTC141922",
  "name": "Orchidale Infra India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2011-04-20",
  "status": "Active",
  "capital": 18600000
 },
 {
  "number": "U85430KL1987PTC142059",
  "name": "Indrayani Healthcare Private Limited",
  "old": "Quillon Textiles Private Limited",
  "state": "Kerala",
  "date": "1987-12-19",
  "status": "Amalgamated",
  "capital": 3000000
 },
 {
  "number": "U49853GJ1988PTC142196",
  "name": "Bluepeak Packaging India Private Limited",
  "old": "Rangoliya Steels Private Limited",
  "state": "Gujarat",
  "date": "1988-05-17",
  "status": "Active",
  "capital": 24000000
 },
 {
  "number": "U66525TN1999PTC142333",
  "name": "Jaldhara Textiles Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1999-02-20",
  "status": "Active",
  "capital": 46100000
 },
 {
  "number": "U60724RJ2023PTC142470",
  "name": "Kaveriya Logistics Private Limited",
  "old": "Manthan Infra Private Limited",
  "state": "Rajasthan",
  "date": "2023-05-23",
  "status": "Amalgamated",
  "capital": 40700000
 },
 {
  "number": "U23387TN1996PLC142607",
  "name": "Falconry Trading Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1996-01-15",
  "status": "Active",
  "capital": 1900000
 },
 {
  "number": "U91028WB2016PTC142744",
  "name": "Tarangini Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2016-01-27",
  "status": "Active",
  "capital": 19000000
 },
 {
  "number": "U44194RJ1995PTC142881",
  "name": "Jaldhara Healthcare Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1995-11-25",
  "status": "Active",
  "capital": 18000000
 },
 {
  "number": "U99803WB2021PTC143018",
  "name": "Quillon Software Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2021-03-14",
  "status": "Active",
  "capital": 24100000
 },
 {
  "number": "U33701WB2020PTC143155",
  "name": "Udayan Electricals Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2020-09-18",
  "status": "Active",
  "capital": 24400000
 },
 {
  "number": "U54976MH1996PTC143292",
  "name": "Quillon Packaging Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1996-01-27",
  "status": "Active",
  "capital": 29100000
 },
 {
  "number": "U19835RJ2017PTC143429",
  "name": "Indrayani Agro India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2017-02-18",
  "status": "Amalgamated",
  "capital": 6900000
 },
 {
  "number": "U33615TN2016PTC143566",
  "name": "Zephyrus Foods Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2016-01-07",
  "status": "Active",
  "capital": 43700000
 },
 {
  "number": "U61927WB1987PTC143703",
  "name": "Sahyadriya Foods Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1987-06-18",
  "status": "Strike Off",
  "capital": 2500000
 },
 {
  "number": "U83575UP2009PTC143840",
  "name": "Kaveriya Chemicals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2009-12-08",
  "status": "Active",
  "capital": 14500000
 },
 {
  "number": "U52047DL1997PTC143977",
  "name": "Manthan Chemicals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1997-07-25",
  "status": "Active",
  "capital": 18600000
 },
 {
  "number": "U59649WB2003PTC144114",
  "name": "Tarangini Healthcare Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2003-02-17",
  "status": "Strike Off",
  "capital": 42900000
 },
 {
  "number": "U72894GJ2012PTC144251",
  "name": "Devgiri Trading India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2012-09-21",
  "status": "Strike Off",
  "capital": 21000000
 },
 {
  "number": "U90728UP2015PTC144388",
  "name": "Tarangini Packaging Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2015-10-08",
  "status": "Active",
  "capital": 10700000
 },
 {
  "number": "U32625GJ1999PTC144525",
  "name": "Rangoliya Textiles Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1999-06-10",
  "status": "Strike Off",
  "capital": 37400000
 },
 {
  "number": "U48920KL2017PTC144662",
  "name": "Jaldhara Textiles Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2017-10-25",
  "status": "Active",
  "capital": 2300000
 },
 {
  "number": "U57465KA2014PTC144799",
  "name": "Lotusfield Chemicals Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2014-04-21",
  "status": "Active",
  "capital": 40500000
 },
 {
  "number": "U30110DL2009PTC144936",
  "name": "Zephyrus Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2009-04-23",
  "status": "Active",
  "capital": 13800000
 },
 {
  "number": "U96644TG2011PLC145073",
  "name": "Girnar Trading Limited",
  "old": "Indrayani Steels Limited",
  "state": "Telangana",
  "date": "2011-12-14",
  "status": "Active",
  "capital": 800000
 },
 {
  "number": "U78609RJ2019PTC145210",
  "name": "Harbourly Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2019-09-22",
  "status": "Active",
  "capital": 15100000
 },
 {
  "number": "U23343WB1989PTC145347",
  "name": "Orchidale Software Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1989-05-24",
  "status": "Under Liquidation",
  "capital": 12500000
 },
 {
  "number": "U72470TG1995PTC145484",
  "name": "Aarohan Electricals India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1995-06-02",
  "status": "Amalgamated",
  "capital": 34100000
 },
 {
  "number": "U46621GJ2024PTC145621",
  "name": "Lotusfield Packaging India Private Limited",
  "old": "Jaldhara Textiles Private Limited",
  "state": "Gujarat",
  "date": "2024-06-18",
  "status": "Active",
  "capital": 21600000
 },
 {
  "number": "U18067UP2010PTC145758",
  "name": "Quillon Steels Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2010-09-25",
  "status": "Active",
  "capital": 38300000
 },
 {
  "number": "U69669GJ2023PTC145895",
  "name": "Westbrooke Packaging Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2023-04-07",
  "status": "Active",
  "capital": 12400000
 },
 {
  "number": "U64897UP1993PTC146032",
  "name": "Vasundhra Logistics India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1993-02-09",
  "status": "Strike Off",
  "capital": 7100000
 },
 {
  "number": "U37637KL1990PTC146169",
  "name": "Orchidale Packaging Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1990-06-16",
  "status": "Under Liquidation",
  "capital": 47300000
 },
 {
  "number": "U84345TG1997PLC146306",
  "name": "Girnar Trading India Limited",
  "old": "",
  "state": "Telangana",
  "date": "1997-03-24",
  "status": "Active",
  "capital": 11800000
 },
 {
  "number": "U77062UP1999PTC146443",
  "name": "Vasundhra Infra Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1999-02-03",
  "status": "Active",
  "capital": 24600000
 },
 {
  "number": "U27372DL2018PTC146580",
  "name": "Rangoliya Healthcare Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2018-12-10",
  "status": "Under Liquidation",
  "capital": 28600000
 },
 {
  "number": "U26741RJ2019PTC146717",
  "name": "Girnar Packaging India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2019-11-08",
  "status": "Amalgamated",
  "capital": 33700000
 },
 {
  "number": "U43122DL1989PTC146854",
  "name": "Everline Agro India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1989-01-07",
  "status": "Active",
  "capital": 44200000
 },
 {
  "number": "U66355MH2003PTC146991",
  "name": "Zephyrus Trading India Private Limited",
  "old": "Devgiri Electricals Private Limited",
  "state": "Maharashtra",
  "date": "2003-05-18",
  "status": "Under Liquidation",
  "capital": 31500000
 },
 {
  "number": "U10886GJ2013PTC147128",
  "name": "Kaveriya Chemicals India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2013-01-03",
  "status": "Active",
  "capital": 41100000
 },
 {
  "number": "U18082TG1996PTC147265",
  "name": "Harbourly Logistics Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1996-07-16",
  "status": "Active",
  "capital": 39800000
 },
 {
  "number": "U62560GJ2000PTC147402",
  "name": "Parvatiya Healthcare Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2000-07-21",
  "status": "Strike Off",
  "capital": 26700000
 },
 {
  "number": "U64626RJ1994PTC147539",
  "name": "Manthan Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1994-12-20",
  "status": "Active",
  "capital": 21900000
 },
 {
  "number": "U77309DL1993PLC147676",
  "name": "Tarangini Chemicals Limited",
  "old": "",
  "state": "Delhi",
  "date": "1993-12-01",
  "status": "Active",
  "capital": 6800000
 },
 {
  "number": "U10578RJ2006PTC147813",
  "name": "Manthan Logistics Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2006-11-19",
  "status": "Active",
  "capital": 14600000
 },
 {
  "number": "U80127TN2004PTC147950",
  "name": "Indrayani Software Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2004-10-17",
  "status": "Active",
  "capital": 2500000
 },
 {
  "number": "U42962DL1987PTC148087",
  "name": "Harbourly Chemicals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1987-11-16",
  "status": "Active",
  "capital": 300000
 },
 {
  "number": "U93335MH1997PTC148224",
  "name": "Yashodeep Steels Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1997-07-16",
  "status": "Strike Off",
  "capital": 800000
 },
 {
  "number": "U35214WB2011PLC148361",
  "name": "Udayan Chemicals India Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2011-08-07",
  "status": "Active",
  "capital": 36500000
 },
 {
  "number": "U84331KA1987PTC148498",
  "name": "Nilgirica Foods Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1987-09-06",
  "status": "Strike Off",
  "capital": 40900000
 },
 {
  "number": "U28442KL2011PTC148635",
  "name": "Falconry Logistics India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2011-11-22",
  "status": "Active",
  "capital": 29900000
 },
 {
  "number": "U77904TG2017PTC148772",
  "name": "Sahyadriya Healthcare Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2017-06-06",
  "status": "Active",
  "capital": 23300000
 },
 {
  "number": "U93119GJ2020PTC148909",
  "name": "Zephyrus Healthcare India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2020-08-04",
  "status": "Active",
  "capital": 11400000
 },
 {
  "number": "U99851RJ1985PTC149046",
  "name": "Parvatiya Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1985-11-16",
  "status": "Under Liquidation",
  "capital": 35700000
 },
 {
  "number": "U68826DL1998PTC149183",
  "name": "Chandika Trading Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1998-02-07",
  "status": "Active",
  "capital": 21100000
 },
 {
  "number": "U29561TG2021PTC149320",
  "name": "Everline Software India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2021-01-15",
  "status": "Under Liquidation",
  "capital": 40500000
 },
 {
  "number": "U34473GJ1999PLC149457",
  "name": "Sahyadriya Foods India Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1999-03-23",
  "status": "Active",
  "capital": 41800000
 },
 {
  "number": "U42714GJ2022PTC149594",
  "name": "Westbrooke Textiles India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2022-04-16",
  "status": "Active",
  "capital": 15200000
 },
 {
  "number": "U66126DL1989PTC149731",
  "name": "Quillon Packaging India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1989-03-06",
  "status": "Strike Off",
  "capital": 39800000
 },
 {
  "number": "U60065GJ2012PTC149868",
  "name": "Udayan Packaging Private Limited",
  "old": "Lotusfield Healthcare Pvt Ltd",
  "state": "Gujarat",
  "date": "2012-02-28",
  "status": "Under Liquidation",
  "capital": 30100000
 },
 {
  "number": "U22249TG2009PTC150005",
  "name": "Everline Packaging Private Limited",
  "old": "Vasundhra Agro Pvt Ltd",
  "state": "Telangana",
  "date": "2009-04-02",
  "status": "Under Liquidation",
  "capital": 48900000
 },
 {
  "number": "U59258KL1999PTC150142",
  "name": "Yashodeep Electricals India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1999-11-06",
  "status": "Active",
  "capital": 13800000
 },
 {
  "number": "U58912MH2009PLC150279",
  "name": "Harbourly Agro India Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2009-06-28",
  "status": "Amalgamated",
  "capital": 34500000
 },
 {
  "number": "U30070KA2021PLC150416",
  "name": "Rangoliya Foods Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2021-10-27",
  "status": "Amalgamated",
  "capital": 43300000
 },
 {
  "number": "U99128UP1986PTC150553",
  "name": "Devgiri Chemicals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1986-08-08",
  "status": "Under Liquidation",
  "capital": 45100000
 },
 {
  "number": "U20298TN2003PTC150690",
  "name": "Bluepeak Infra India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2003-10-21",
  "status": "Active",
  "capital": 43800000
 },
 {
  "number": "U15686MH2006PTC150827",
  "name": "Orchidale Steels India Private Limited",
  "old": "Sahyadriya Software Private Limited",
  "state": "Maharashtra",
  "date": "2006-07-12",
  "status": "Active",
  "capital": 25100000
 },
 {
  "number": "U65809MH2001PTC150964",
  "name": "Devgiri Healthcare Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2001-09-15",
  "status": "Active",
  "capital": 27600000
 },
 {
  "number": "U53987GJ2022PTC151101",
  "name": "Devgiri Agro India Private Limited",
  "old": "Nilgirica Healthcare Private Limited",
  "state": "Gujarat",
  "date": "2022-03-15",
  "status": "Under Liquidation",
  "capital": 34300000
 },
 {
  "number": "U49057GJ2016PTC151238",
  "name": "Orchidale Steels Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2016-03-17",
  "status": "Active",
  "capital": 33700000
 },
 {
  "number": "U51533UP2022PTC151375",
  "name": "Everline Software India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2022-09-18",
  "status": "Active",
  "capital": 18800000
 },
 {
  "number": "U94351WB2023PLC151512",
  "name": "Vasundhra Software Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2023-07-22",
  "status": "Strike Off",
  "capital": 23900000
 },
 {
  "number": "U55060GJ1987PTC151649",
  "name": "Everline Agro Private Limited",
  "old": "Manthan Agro Pvt Ltd",
  "state": "Gujarat",
  "date": "1987-11-18",
  "status": "Strike Off",
  "capital": 30400000
 },
 {
  "number": "U51316GJ2005PLC151786",
  "name": "Harbourly Electricals Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2005-12-04",
  "status": "Active",
  "capital": 29600000
 },
 {
  "number": "U24343UP2014PTC151923",
  "name": "Parvatiya Packaging Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2014-08-14",
  "status": "Active",
  "capital": 15100000
 },
 {
  "number": "U51307DL2011PTC152060",
  "name": "Vasundhra Healthcare India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2011-04-25",
  "status": "Amalgamated",
  "capital": 42200000
 },
 {
  "number": "U77027GJ2009PTC152197",
  "name": "Yashodeep Foods India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2009-02-28",
  "status": "Amalgamated",
  "capital": 4900000
 },
 {
  "number": "U77644KL2022PTC152334",
  "name": "Udayan Healthcare Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2022-12-17",
  "status": "Active",
  "capital": 12000000
 },
 {
  "number": "U86370TN2015PTC152471",
  "name": "Yashodeep Foods India Private Limited",
  "old": "Aarohan Foods Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2015-08-07",
  "status": "Active",
  "capital": 6000000
 },
 {
  "number": "U70824RJ1986PTC152608",
  "name": "Vasundhra Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1986-05-04",
  "status": "Active",
  "capital": 26700000
 },
 {
  "number": "U54185TN2012PLC152745",
  "name": "Yashodeep Agro Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2012-10-17",
  "status": "Active",
  "capital": 500000
 },
 {
  "number": "U40377MH1996PTC152882",
  "name": "Tarangini Packaging Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1996-12-27",
  "status": "Active",
  "capital": 18000000
 },
 {
  "number": "U72647TN2003PTC153019",
  "name": "Quillon Trading Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2003-01-24",
  "status": "Under Liquidation",
  "capital": 11300000
 },
 {
  "number": "U75793GJ2012PTC153156",
  "name": "Orchidale Steels Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2012-06-18",
  "status": "Amalgamated",
  "capital": 41300000
 },
 {
  "number": "U63232DL2013PTC153293",
  "name": "Kaveriya Electricals Private Limited",
  "old": "Orchidale Logistics Pvt Ltd",
  "state": "Delhi",
  "date": "2013-09-19",
  "status": "Under Liquidation",
  "capital": 7400000
 },
 {
  "number": "U45725KA2023PLC153430",
  "name": "Jaldhara Electricals Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2023-11-11",
  "status": "Strike Off",
  "capital": 18000000
 },
 {
  "number": "U29080UP1998PTC153567",
  "name": "Orchidale Software Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1998-09-05",
  "status": "Active",
  "capital": 13100000
 },
 {
  "number": "U71110UP1997PTC153704",
  "name": "Parvatiya Software Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1997-02-28",
  "status": "Under Liquidation",
  "capital": 33000000
 },
 {
  "number": "U31713TG2013PTC153841",
  "name": "Udayan Healthcare Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2013-12-15",
  "status": "Amalgamated",
  "capital": 5900000
 },
 {
  "number": "U90331WB2002PLC153978",
  "name": "Harbourly Textiles India Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2002-02-14",
  "status": "Amalgamated",
  "capital": 11600000
 },
 {
  "number": "U21877DL1996PLC154115",
  "name": "Nilgirica Textiles Limited",
  "old": "Harbourly Infra Limited",
  "state": "Delhi",
  "date": "1996-08-17",
  "status": "Active",
  "capital": 11000000
 },
 {
  "number": "U17782DL2020PTC154252",
  "name": "Tarangini Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2020-02-24",
  "status": "Active",
  "capital": 12000000
 },
 {
  "number": "U48161TG1999PTC154389",
  "name": "Sahyadriya Textiles Private Limited",
  "old": "Zephyrus Textiles Pvt Ltd",
  "state": "Telangana",
  "date": "1999-11-02",
  "status": "Strike Off",
  "capital": 28100000
 },
 {
  "number": "U52013DL2011PTC154526",
  "name": "Zephyrus Electricals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2011-07-23",
  "status": "Strike Off",
  "capital": 15000000
 },
 {
  "number": "U49399DL2014PTC154663",
  "name": "Westbrooke Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2014-02-28",
  "status": "Active",
  "capital": 44800000
 },
 {
  "number": "U75622MH2000PTC154800",
  "name": "Everline Steels Private Limited",
  "old": "Vasundhra Software Pvt Ltd",
  "state": "Maharashtra",
  "date": "2000-12-05",
  "status": "Active",
  "capital": 27700000
 },
 {
  "number": "U89024DL1997PTC154937",
  "name": "Tarangini Textiles India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1997-02-25",
  "status": "Strike Off",
  "capital": 34700000
 },
 {
  "number": "U22375DL1995PLC155074",
  "name": "Falconry Steels Limited",
  "old": "",
  "state": "Delhi",
  "date": "1995-09-25",
  "status": "Active",
  "capital": 8400000
 },
 {
  "number": "U48178TN2017PTC155211",
  "name": "Manthan Textiles Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2017-11-26",
  "status": "Amalgamated",
  "capital": 40200000
 },
 {
  "number": "U36548UP1993PTC155348",
  "name": "Kaveriya Trading Private Limited",
  "old": "Rangoliya Steels Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1993-05-02",
  "status": "Active",
  "capital": 48000000
 },
 {
  "number": "U83597KA1990PTC155485",
  "name": "Vasundhra Chemicals Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1990-01-16",
  "status": "Active",
  "capital": 12100000
 },
 {
  "number": "U89020GJ2020PTC155622",
  "name": "Indrayani Foods Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2020-03-15",
  "status": "Active",
  "capital": 17400000
 },
 {
  "number": "U78359TG1985PTC155759",
  "name": "Rangoliya Trading Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1985-01-05",
  "status": "Active",
  "capital": 33600000
 },
 {
  "number": "U76004KA2023PTC155896",
  "name": "Tarangini Steels India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2023-05-12",
  "status": "Active",
  "capital": 19300000
 },
 {
  "number": "U68176GJ1988PTC156033",
  "name": "Sahyadriya Textiles India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1988-03-13",
  "status": "Amalgamated",
  "capital": 34100000
 },
 {
  "number": "U92318TN2014PTC156170",
  "name": "Bluepeak Logistics India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2014-03-02",
  "status": "Amalgamated",
  "capital": 11300000
 },
 {
  "number": "U92650GJ2013PTC156307",
  "name": "Kaveriya Software Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2013-12-24",
  "status": "Active",
  "capital": 8900000
 },
 {
  "number": "U43087GJ2000PTC156444",
  "name": "Tarangini Agro Private Limited",
  "old": "Manthan Foods Pvt Ltd",
  "state": "Gujarat",
  "date": "2000-03-12",
  "status": "Amalgamated",
  "capital": 24800000
 },
 {
  "number": "U96968TN1999PTC156581",
  "name": "Aarohan Logistics India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1999-06-05",
  "status": "Active",
  "capital": 4700000
 },
 {
  "number": "U61171KL2018PTC156718",
  "name": "Everline Textiles India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2018-04-04",
  "status": "Amalgamated",
  "capital": 13800000
 },
 {
  "number": "U21285UP1992PTC156855",
  "name": "Orchidale Electricals (India) Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1992-09-14",
  "status": "Active",
  "capital": 4900000
 },
 {
  "number": "U53916TG1986PTC156992",
  "name": "Jaldhara Agro Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1986-01-24",
  "status": "Active",
  "capital": 700000
 },
 {
  "number": "U98736TG2000PTC157129",
  "name": "Manthan Logistics Private Limited",
  "old": "Harbourly Trading Pvt Ltd",
  "state": "Telangana",
  "date": "2000-12-05",
  "status": "Active",
  "capital": 32800000
 },
 {
  "number": "U15726GJ2024PTC157266",
  "name": "Lotusfield Agro Private Limited",
  "old": "Rangoliya Steels Private Limited",
  "state": "Gujarat",
  "date": "2024-11-08",
  "status": "Under Liquidation",
  "capital": 14100000
 },
 {
  "number": "U40932UP2011PTC157403",
  "name": "Udayan Logistics Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2011-02-13",
  "status": "Active",
  "capital": 12300000
 },
 {
  "number": "U59928MH2024PTC157540",
  "name": "Girnar Steels Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2024-01-22",
  "status": "Amalgamated",
  "capital": 5600000
 },
 {
  "number": "U67635DL2004PTC157677",
  "name": "Bluepeak Software Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2004-10-19",
  "status": "Active",
  "capital": 45900000
 },
 {
  "number": "U71724WB2016PTC157814",
  "name": "Yashodeep Healthcare Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2016-01-17",
  "status": "Active",
  "capital": 16500000
 },
 {
  "number": "U32719MH1985PTC157951",
  "name": "Devgiri Infra Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1985-04-09",
  "status": "Under Liquidation",
  "capital": 400000
 },
 {
  "number": "U48506KL2005PTC158088",
  "name": "Chandika Electricals Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2005-09-06",
  "status": "Active",
  "capital": 46500000
 },
 {
  "number": "U93293UP1990PTC158225",
  "name": "Jaldhara Healthcare Private Limited",
  "old": "Yashodeep Logistics Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1990-10-17",
  "status": "Strike Off",
  "capital": 32000000
 },
 {
  "number": "U57492WB1988PTC158362",
  "name": "Tarangini Logistics India Private Limited",
  "old": "Zephyrus Logistics Pvt Ltd",
  "state": "West Bengal",
  "date": "1988-02-25",
  "status": "Active",
  "capital": 20200000
 },
 {
  "number": "U63545DL2023PTC158499",
  "name": "Quillon Agro India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2023-01-04",
  "status": "Under Liquidation",
  "capital": 36000000
 },
 {
  "number": "U94639MH2013PTC158636",
  "name": "Nilgirica Packaging Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2013-12-13",
  "status": "Amalgamated",
  "capital": 35800000
 },
 {
  "number": "U64651DL1994PTC158773",
  "name": "Parvatiya Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1994-07-28",
  "status": "Active",
  "capital": 37500000
 },
 {
  "number": "U51928TN2003PTC158910",
  "name": "Yashodeep Software India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2003-01-25",
  "status": "Amalgamated",
  "capital": 5400000
 },
 {
  "number": "U92036DL1992PTC159047",
  "name": "Harbourly Steels India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1992-11-26",
  "status": "Amalgamated",
  "capital": 32700000
 },
 {
  "number": "U84481UP1999PTC159184",
  "name": "Westbrooke Healthcare Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1999-02-24",
  "status": "Active",
  "capital": 22400000
 },
 {
  "number": "U68226KL1999PTC159321",
  "name": "Falconry Trading Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1999-09-13",
  "status": "Active",
  "capital": 8600000
 },
 {
  "number": "U17280KA2007PTC159458",
  "name": "Chandika Healthcare Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2007-03-15",
  "status": "Strike Off",
  "capital": 21800000
 },
 {
  "number": "U59980TN1990PTC159595",
  "name": "Chandika Electricals India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1990-01-11",
  "status": "Amalgamated",
  "capital": 42100000
 },
 {
  "number": "U67848KL2024PTC159732",
  "name": "Zephyrus Steels Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2024-09-14",
  "status": "Active",
  "capital": 40100000
 },
 {
  "number": "U53389TG2014PTC159869",
  "name": "Yashodeep Healthcare India Private Limited",
  "old": "Lotusfield Software Pvt Ltd",
  "state": "Telangana",
  "date": "2014-08-06",
  "status": "Strike Off",
  "capital": 6500000
 },
 {
  "number": "U91787TN1987PTC160006",
  "name": "Zephyrus Chemicals India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1987-11-09",
  "status": "Active",
  "capital": 46300000
 },
 {
  "number": "U99653UP1997PTC160143",
  "name": "Chandika Software Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1997-06-05",
  "status": "Active",
  "capital": 18800000
 },
 {
  "number": "U15732RJ1988PTC160280",
  "name": "Bluepeak Foods Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1988-02-24",
  "status": "Under Liquidation",
  "capital": 22300000
 },
 {
  "number": "U56674RJ1991PTC160417",
  "name": "Indrayani Chemicals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1991-04-06",
  "status": "Active",
  "capital": 11100000
 },
 {
  "number": "U71287TN1999PLC160554",
  "name": "Udayan Agro (India) Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1999-08-11",
  "status": "Active",
  "capital": 28900000
 },
 {
  "number": "U42544RJ2007PTC160691",
  "name": "Yashodeep Foods Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2007-12-20",
  "status": "Active",
  "capital": 45000000
 },
 {
  "number": "U16054DL2019PTC160828",
  "name": "Westbrooke Chemicals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2019-11-18",
  "status": "Active",
  "capital": 22600000
 },
 {
  "number": "U42591UP2003PTC160965",
  "name": "Quillon Logistics Private Limited",
  "old": "Falconry Electricals Private Limited",
  "state": "Uttar Pradesh",
  "date": "2003-03-24",
  "status": "Active",
  "capital": 34700000
 },
 {
  "number": "U81513WB1996PTC161102",
  "name": "Aarohan Infra (India) Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1996-03-23",
  "status": "Active",
  "capital": 25500000
 },
 {
  "number": "U96193UP2022PTC161239",
  "name": "Kaveriya Electricals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2022-09-07",
  "status": "Active",
  "capital": 400000
 },
 {
  "number": "U86644WB2004PTC161376",
  "name": "Yashodeep Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2004-11-21",
  "status": "Active",
  "capital": 32900000
 },
 {
  "number": "U45197TN1989PTC161513",
  "name": "Quillon Steels Private Limited",
  "old": "Harbourly Agro Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "1989-04-11",
  "status": "Active",
  "capital": 11000000
 },
 {
  "number": "U66002MH2011PTC161650",
  "name": "Kaveriya Trading Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-08-08",
  "status": "Under Liquidation",
  "capital": 36500000
 },
 {
  "number": "U26229MH2020PTC161787",
  "name": "Harbourly Foods Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2020-09-11",
  "status": "Amalgamated",
  "capital": 19800000
 },
 {
  "number": "U52871TN2019PTC161924",
  "name": "Falconry Packaging Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2019-12-10",
  "status": "Under Liquidation",
  "capital": 46000000
 },
 {
  "number": "U98873UP2015PTC162061",
  "name": "Vasundhra Textiles Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2015-05-23",
  "status": "Strike Off",
  "capital": 2600000
 },
 {
  "number": "U33749TN1987PTC162198",
  "name": "Girnar Steels Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "1987-12-11",
  "status": "Active",
  "capital": 7700000
 },
 {
  "number": "U96730KL2011PTC162335",
  "name": "Rangoliya Textiles Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2011-10-25",
  "status": "Active",
  "capital": 15700000
 },
 {
  "number": "U13260RJ2016PTC162472",
  "name": "Quillon Chemicals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2016-07-28",
  "status": "Active",
  "capital": 33100000
 },
 {
  "number": "U41337KA2002PTC162609",
  "name": "Chandika Steels Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2002-08-11",
  "status": "Active",
  "capital": 31400000
 },
 {
  "number": "U94127WB2014PTC162746",
  "name": "Westbrooke Software Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2014-04-05",
  "status": "Strike Off",
  "capital": 8100000
 },
 {
  "number": "U72119DL2022PTC162883",
  "name": "Harbourly Logistics Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2022-09-19",
  "status": "Strike Off",
  "capital": 43200000
 },
 {
  "number": "U69134MH2015PTC163020",
  "name": "Zephyrus Software Private Limited",
  "old": "Udayan Software Pvt Ltd",
  "state": "Maharashtra",
  "date": "2015-06-04",
  "status": "Active",
  "capital": 31900000
 },
 {
  "number": "U16289UP1994PTC163157",
  "name": "Manthan Chemicals Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1994-07-21",
  "status": "Active",
  "capital": 46600000
 },
 {
  "number": "U47388UP2007PTC163294",
  "name": "Kaveriya Steels Private Limited",
  "old": "Harbourly Packaging Private Limited",
  "state": "Uttar Pradesh",
  "date": "2007-10-13",
  "status": "Amalgamated",
  "capital": 5900000
 },
 {
  "number": "U79601GJ1996PLC163431",
  "name": "Lotusfield Chemicals (India) Limited",
  "old": "Devgiri Chemicals Limited",
  "state": "Gujarat",
  "date": "1996-09-08",
  "status": "Active",
  "capital": 47100000
 },
 {
  "number": "U64535TN2022PTC163568",
  "name": "Yashodeep Software India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2022-03-20",
  "status": "Active",
  "capital": 41500000
 },
 {
  "number": "U28700RJ2014PTC163705",
  "name": "Girnar Trading Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2014-06-25",
  "status": "Strike Off",
  "capital": 8800000
 },
 {
  "number": "U77207UP1990PTC163842",
  "name": "Indrayani Foods Private Limited",
  "old": "Quillon Foods Private Limited",
  "state": "Uttar Pradesh",
  "date": "1990-07-20",
  "status": "Amalgamated",
  "capital": 26200000
 },
 {
  "number": "U70390KA1988PTC163979",
  "name": "Westbrooke Foods (India) Private Limited",
  "old": "Quillon Agro Private Limited",
  "state": "Karnataka",
  "date": "1988-01-09",
  "status": "Amalgamated",
  "capital": 16200000
 },
 {
  "number": "U36960RJ1996PTC164116",
  "name": "Orchidale Textiles India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1996-04-02",
  "status": "Active",
  "capital": 26700000
 },
 {
  "number": "U70674RJ1993PTC164253",
  "name": "Indrayani Agro India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1993-01-22",
  "status": "Active",
  "capital": 48900000
 },
 {
  "number": "U97756TG1995PTC164390",
  "name": "Kaveriya Packaging India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1995-12-26",
  "status": "Strike Off",
  "capital": 44400000
 },
 {
  "number": "U54583KL1989PTC164527",
  "name": "Vasundhra Infra Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "1989-02-12",
  "status": "Strike Off",
  "capital": 26500000
 },
 {
  "number": "U74393MH2013PTC164664",
  "name": "Orchidale Chemicals India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2013-04-11",
  "status": "Active",
  "capital": 21800000
 },
 {
  "number": "U31544KL1991PLC164801",
  "name": "Parvatiya Electricals India Limited",
  "old": "",
  "state": "Kerala",
  "date": "1991-07-14",
  "status": "Active",
  "capital": 5000000
 },
 {
  "number": "U87565DL2019PTC164938",
  "name": "Falconry Agro India Private Limited",
  "old": "Nilgirica Logistics Private Limited",
  "state": "Delhi",
  "date": "2019-02-04",
  "status": "Active",
  "capital": 3600000
 },
 {
  "number": "U46920DL2013PLC165075",
  "name": "Udayan Agro India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2013-04-14",
  "status": "Active",
  "capital": 7700000
 },
 {
  "number": "U88166TG2004PTC165212",
  "name": "Indrayani Textiles (India) Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2004-02-01",
  "status": "Active",
  "capital": 37800000
 },
 {
  "number": "U97283DL1995PTC165349",
  "name": "Udayan Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1995-01-23",
  "status": "Strike Off",
  "capital": 1900000
 },
 {
  "number": "U68654KA1998PTC165486",
  "name": "Manthan Foods India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1998-08-10",
  "status": "Active",
  "capital": 17200000
 },
 {
  "number": "U80723TN2002PTC165623",
  "name": "Indrayani Packaging India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2002-01-01",
  "status": "Active",
  "capital": 40800000
 },
 {
  "number": "U80190KA2024PTC165760",
  "name": "Kaveriya Trading Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2024-10-02",
  "status": "Active",
  "capital": 36700000
 },
 {
  "number": "U84360KL2007PTC165897",
  "name": "Vasundhra Chemicals Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2007-08-18",
  "status": "Active",
  "capital": 31600000
 },
 {
  "number": "U64138RJ2006PTC166034",
  "name": "Quillon Infra Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2006-05-09",
  "status": "Strike Off",
  "capital": 42800000
 },
 {
  "number": "U81194KL2021PLC166171",
  "name": "Lotusfield Steels Limited",
  "old": "",
  "state": "Kerala",
  "date": "2021-08-18",
  "status": "Amalgamated",
  "capital": 46400000
 },
 {
  "number": "U19068TN2023PTC166308",
  "name": "Vasundhra Textiles India Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2023-03-15",
  "status": "Active",
  "capital": 5500000
 },
 {
  "number": "U49302KL1994PLC166445",
  "name": "Aarohan Electricals India Limited",
  "old": "",
  "state": "Kerala",
  "date": "1994-08-26",
  "status": "Amalgamated",
  "capital": 35600000
 },
 {
  "number": "U39453GJ1997PTC166582",
  "name": "Orchidale Chemicals Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1997-01-16",
  "status": "Strike Off",
  "capital": 19000000
 },
 {
  "number": "U61553KL1999PLC166719",
  "name": "Falconry Infra India Limited",
  "old": "",
  "state": "Kerala",
  "date": "1999-04-24",
  "status": "Active",
  "capital": 9500000
 },
 {
  "number": "U98433RJ2019PTC166856",
  "name": "Lotusfield Agro Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2019-05-28",
  "status": "Active",
  "capital": 2400000
 },
 {
  "number": "U17988DL1997PTC166993",
  "name": "Aarohan Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1997-04-04",
  "status": "Active",
  "capital": 49200000
 },
 {
  "number": "U53191MH2017PTC167130",
  "name": "Yashodeep Healthcare India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2017-11-16",
  "status": "Amalgamated",
  "capital": 36100000
 },
 {
  "number": "U93577TG2008PTC167267",
  "name": "Falconry Trading India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2008-12-08",
  "status": "Active",
  "capital": 34600000
 },
 {
  "number": "U31132MH1999PTC167404",
  "name": "Rangoliya Chemicals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1999-03-04",
  "status": "Amalgamated",
  "capital": 26300000
 },
 {
  "number": "U89670UP1998PTC167541",
  "name": "Indrayani Electricals Private Limited",
  "old": "Vasundhra Packaging Private Limited",
  "state": "Uttar Pradesh",
  "date": "1998-04-22",
  "status": "Active",
  "capital": 16000000
 },
 {
  "number": "U83648DL2019PTC167678",
  "name": "Zephyrus Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2019-01-26",
  "status": "Strike Off",
  "capital": 43400000
 },
 {
  "number": "U25735TG2009PTC167815",
  "name": "Udayan Chemicals India Private Limited",
  "old": "Orchidale Trading Private Limited",
  "state": "Telangana",
  "date": "2009-02-28",
  "status": "Active",
  "capital": 45000000
 },
 {
  "number": "U12678GJ2013PTC167952",
  "name": "Yashodeep Healthcare (India) Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2013-04-22",
  "status": "Amalgamated",
  "capital": 42200000
 },
 {
  "number": "U32942KA1989PTC168089",
  "name": "Bluepeak Foods Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1989-02-08",
  "status": "Active",
  "capital": 12100000
 },
 {
  "number": "U26974MH2011PTC168226",
  "name": "Yashodeep Steels India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2011-09-05",
  "status": "Active",
  "capital": 13500000
 },
 {
  "number": "U49388TG1992PTC168363",
  "name": "Devgiri Infra India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1992-08-25",
  "status": "Strike Off",
  "capital": 18200000
 },
 {
  "number": "U30439MH2002PTC168500",
  "name": "Aarohan Foods Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2002-05-15",
  "status": "Under Liquidation",
  "capital": 22500000
 },
 {
  "number": "U82483KL1990PLC168637",
  "name": "Parvatiya Foods Limited",
  "old": "",
  "state": "Kerala",
  "date": "1990-03-17",
  "status": "Under Liquidation",
  "capital": 21700000
 },
 {
  "number": "U83978KL2015PTC168774",
  "name": "Girnar Textiles Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2015-02-17",
  "status": "Strike Off",
  "capital": 26700000
 },
 {
  "number": "U32547RJ2023PTC168911",
  "name": "Yashodeep Chemicals Private Limited",
  "old": "Sahyadriya Infra Private Limited",
  "state": "Rajasthan",
  "date": "2023-09-26",
  "status": "Active",
  "capital": 1600000
 },
 {
  "number": "U52197KA2009PTC169048",
  "name": "Udayan Textiles India Private Limited",
  "old": "Indrayani Foods Private Limited",
  "state": "Karnataka",
  "date": "2009-03-17",
  "status": "Amalgamated",
  "capital": 45700000
 },
 {
  "number": "U33735DL1986PTC169185",
  "name": "Jaldhara Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1986-01-04",
  "status": "Active",
  "capital": 35900000
 },
 {
  "number": "U88539RJ1998PTC169322",
  "name": "Udayan Packaging Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1998-06-02",
  "status": "Under Liquidation",
  "capital": 30900000
 },
 {
  "number": "U75574TN2011PLC169459",
  "name": "Parvatiya Healthcare India Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2011-05-23",
  "status": "Active",
  "capital": 5900000
 },
 {
  "number": "U28295RJ2014PTC169596",
  "name": "Indrayani Chemicals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2014-12-16",
  "status": "Active",
  "capital": 31100000
 },
 {
  "number": "U80635KL2019PTC169733",
  "name": "Vasundhra Healthcare Private Limited",
  "old": "Harbourly Electricals Pvt Ltd",
  "state": "Kerala",
  "date": "2019-10-05",
  "status": "Active",
  "capital": 36300000
 },
 {
  "number": "U17563RJ1992PTC169870",
  "name": "Jaldhara Steels Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1992-12-19",
  "status": "Active",
  "capital": 19800000
 },
 {
  "number": "U47042GJ2023PTC170007",
  "name": "Westbrooke Packaging India Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2023-11-06",
  "status": "Active",
  "capital": 17100000
 },
 {
  "number": "U71702UP2017PLC170144",
  "name": "Indrayani Infra India Limited",
  "old": "Jaldhara Healthcare Limited",
  "state": "Uttar Pradesh",
  "date": "2017-07-26",
  "status": "Active",
  "capital": 16500000
 },
 {
  "number": "U56766TG2018PTC170281",
  "name": "Udayan Software Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2018-07-23",
  "status": "Active",
  "capital": 19900000
 },
 {
  "number": "U13791DL2006PTC170418",
  "name": "Falconry Packaging India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2006-01-21",
  "status": "Active",
  "capital": 13600000
 },
 {
  "number": "U39604KA2014PTC170555",
  "name": "Orchidale Packaging India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2014-03-11",
  "status": "Under Liquidation",
  "capital": 8200000
 },
 {
  "number": "U54574UP2006PTC170692",
  "name": "Falconry Logistics India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2006-05-17",
  "status": "Active",
  "capital": 4400000
 },
 {
  "number": "U49764DL2015PTC170829",
  "name": "Yashodeep Agro Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2015-12-26",
  "status": "Active",
  "capital": 2400000
 },
 {
  "number": "U24572WB2003PTC170966",
  "name": "Devgiri Electricals Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2003-09-27",
  "status": "Active",
  "capital": 31900000
 },
 {
  "number": "U36578TG1987PTC171103",
  "name": "Parvatiya Agro India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1987-07-17",
  "status": "Active",
  "capital": 30400000
 },
 {
  "number": "U74859KA2005PLC171240",
  "name": "Chandika Logistics Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2005-03-11",
  "status": "Amalgamated",
  "capital": 7500000
 },
 {
  "number": "U46570DL2021PTC171377",
  "name": "Girnar Textiles Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2021-06-20",
  "status": "Active",
  "capital": 45800000
 },
 {
  "number": "U59879KL2008PTC171514",
  "name": "Westbrooke Chemicals Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2008-05-10",
  "status": "Active",
  "capital": 8800000
 },
 {
  "number": "U55625WB2012PLC171651",
  "name": "Chandika Logistics Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2012-07-08",
  "status": "Active",
  "capital": 33500000
 },
 {
  "number": "U53158WB1994PTC171788",
  "name": "Girnar Healthcare Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1994-06-02",
  "status": "Active",
  "capital": 48200000
 },
 {
  "number": "U13682UP2005PLC171925",
  "name": "Orchidale Foods Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2005-11-14",
  "status": "Strike Off",
  "capital": 35200000
 },
 {
  "number": "U52419TN2023PLC172062",
  "name": "Chandika Trading Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2023-05-21",
  "status": "Active",
  "capital": 29100000
 },
 {
  "number": "U44070UP2023PTC172199",
  "name": "Vasundhra Steels Private Limited",
  "old": "Manthan Electricals Private Limited",
  "state": "Uttar Pradesh",
  "date": "2023-11-07",
  "status": "Active",
  "capital": 12300000
 },
 {
  "number": "U41312GJ2012PTC172336",
  "name": "Lotusfield Foods Private Limited",
  "old": "Udayan Electricals Private Limited",
  "state": "Gujarat",
  "date": "2012-05-21",
  "status": "Under Liquidation",
  "capital": 10700000
 },
 {
  "number": "U43824KA2019PTC172473",
  "name": "Vasundhra Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2019-04-11",
  "status": "Active",
  "capital": 25400000
 },
 {
  "number": "U41206RJ2018PTC172610",
  "name": "Everline Electricals Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2018-03-17",
  "status": "Active",
  "capital": 18800000
 },
 {
  "number": "U79927TG2015PTC172747",
  "name": "Westbrooke Steels India Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "2015-09-15",
  "status": "Active",
  "capital": 43200000
 },
 {
  "number": "U47416MH2018PLC172884",
  "name": "Nilgirica Steels Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2018-02-20",
  "status": "Active",
  "capital": 11100000
 },
 {
  "number": "U39765UP1992PTC173021",
  "name": "Harbourly Textiles Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1992-03-02",
  "status": "Active",
  "capital": 36100000
 },
 {
  "number": "U33914MH2021PTC173158",
  "name": "Sahyadriya Electricals Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2021-08-08",
  "status": "Strike Off",
  "capital": 46800000
 },
 {
  "number": "U59870MH2010PTC173295",
  "name": "Quillon Steels India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2010-03-09",
  "status": "Active",
  "capital": 1900000
 },
 {
  "number": "U81496TG1999PTC173432",
  "name": "Rangoliya Textiles Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1999-09-03",
  "status": "Active",
  "capital": 37500000
 },
 {
  "number": "U22731TN2017PLC173569",
  "name": "Udayan Steels Limited",
  "old": "Falconry Software Limited",
  "state": "Tamil Nadu",
  "date": "2017-11-16",
  "status": "Active",
  "capital": 14400000
 },
 {
  "number": "U86225WB2009PTC173706",
  "name": "Bluepeak Infra Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2009-10-24",
  "status": "Amalgamated",
  "capital": 6300000
 },
 {
  "number": "U33383KA2020PTC173843",
  "name": "Orchidale Healthcare India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2020-10-16",
  "status": "Active",
  "capital": 16400000
 },
 {
  "number": "U17177GJ1985PTC173980",
  "name": "Tarangini Electricals India Private Limited",
  "old": "Girnar Foods Pvt Ltd",
  "state": "Gujarat",
  "date": "1985-04-01",
  "status": "Amalgamated",
  "capital": 9500000
 },
 {
  "number": "U82121TN2018PTC174117",
  "name": "Devgiri Chemicals Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2018-01-25",
  "status": "Active",
  "capital": 35100000
 },
 {
  "number": "U81729KA1991PTC174254",
  "name": "Parvatiya Chemicals Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1991-01-04",
  "status": "Active",
  "capital": 42400000
 },
 {
  "number": "U60232MH1985PTC174391",
  "name": "Udayan Foods Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "1985-06-20",
  "status": "Under Liquidation",
  "capital": 28300000
 },
 {
  "number": "U73067MH2021PTC174528",
  "name": "Rangoliya Agro India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2021-11-26",
  "status": "Active",
  "capital": 9900000
 },
 {
  "number": "U97818GJ1987PTC174665",
  "name": "Everline Agro Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1987-05-27",
  "status": "Under Liquidation",
  "capital": 29500000
 },
 {
  "number": "U67253KL2000PLC174802",
  "name": "Sahyadriya Agro Limited",
  "old": "",
  "state": "Kerala",
  "date": "2000-07-08",
  "status": "Active",
  "capital": 11000000
 },
 {
  "number": "U35034KL2015PTC174939",
  "name": "Kaveriya Infra Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2015-02-26",
  "status": "Under Liquidation",
  "capital": 49900000
 },
 {
  "number": "U80484KL2003PTC175076",
  "name": "Udayan Agro Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2003-06-07",
  "status": "Active",
  "capital": 3300000
 },
 {
  "number": "U60933GJ1991PTC175213",
  "name": "Everline Textiles (India) Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1991-04-09",
  "status": "Active",
  "capital": 15500000
 },
 {
  "number": "U15537DL2021PTC175350",
  "name": "Sahyadriya Steels Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2021-03-04",
  "status": "Under Liquidation",
  "capital": 38000000
 },
 {
  "number": "U95914UP2005PLC175487",
  "name": "Indrayani Textiles (India) Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2005-01-11",
  "status": "Amalgamated",
  "capital": 15400000
 },
 {
  "number": "U81184RJ1997PLC175624",
  "name": "Lotusfield Steels Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1997-05-14",
  "status": "Active",
  "capital": 49900000
 },
 {
  "number": "U42931RJ2008PTC175761",
  "name": "Manthan Logistics India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2008-06-11",
  "status": "Amalgamated",
  "capital": 11800000
 },
 {
  "number": "U76073DL2005PTC175898",
  "name": "Orchidale Healthcare India Private Limited",
  "old": "Westbrooke Chemicals Private Limited",
  "state": "Delhi",
  "date": "2005-12-17",
  "status": "Strike Off",
  "capital": 1400000
 },
 {
  "number": "U73928TG1996PTC176035",
  "name": "Kaveriya Steels Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1996-08-24",
  "status": "Amalgamated",
  "capital": 49300000
 },
 {
  "number": "U20168UP2022PTC176172",
  "name": "Girnar Logistics India Private Limited",
  "old": "Westbrooke Trading Private Limited",
  "state": "Uttar Pradesh",
  "date": "2022-12-05",
  "status": "Strike Off",
  "capital": 6600000
 },
 {
  "number": "U11167MH2022PTC176309",
  "name": "Everline Logistics Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2022-10-17",
  "status": "Active",
  "capital": 1700000
 },
 {
  "number": "U62416MH2003PTC176446",
  "name": "Harbourly Chemicals India Private Limited",
  "old": "",
  "state": "Maharashtra",
  "date": "2003-04-08",
  "status": "Active",
  "capital": 3500000
 },
 {
  "number": "U79363DL2021PTC176583",
  "name": "Yashodeep Chemicals Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "2021-12-12",
  "status": "Under Liquidation",
  "capital": 23800000
 },
 {
  "number": "U70567UP2022PTC176720",
  "name": "Chandika Textiles India Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2022-05-01",
  "status": "Amalgamated",
  "capital": 41100000
 },
 {
  "number": "U86806TN2019PTC176857",
  "name": "Vasundhra Packaging India Private Limited",
  "old": "Everline Agro Private Limited",
  "state": "Tamil Nadu",
  "date": "2019-10-15",
  "status": "Active",
  "capital": 13800000
 },
 {
  "number": "U92391RJ2004PTC176994",
  "name": "Indrayani Chemicals Private Limited",
  "old": "Lotusfield Steels Pvt Ltd",
  "state": "Rajasthan",
  "date": "2004-08-10",
  "status": "Amalgamated",
  "capital": 22200000
 },
 {
  "number": "U89253WB2024PTC177131",
  "name": "Parvatiya Trading (India) Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "2024-09-10",
  "status": "Strike Off",
  "capital": 7800000
 },
 {
  "number": "U34593KL2000PTC177268",
  "name": "Manthan Agro India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2000-02-11",
  "status": "Strike Off",
  "capital": 600000
 },
 {
  "number": "U45900GJ1986PLC177405",
  "name": "Orchidale Logistics India Limited",
  "old": "Parvatiya Textiles Limited",
  "state": "Gujarat",
  "date": "1986-10-05",
  "status": "Under Liquidation",
  "capital": 39700000
 },
 {
  "number": "U60298KA1989PTC177542",
  "name": "Indrayani Infra India Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "1989-07-26",
  "status": "Active",
  "capital": 29300000
 },
 {
  "number": "U59802GJ1987PTC177679",
  "name": "Chandika Trading Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1987-07-11",
  "status": "Under Liquidation",
  "capital": 30800000
 },
 {
  "number": "U55246UP2014PLC177816",
  "name": "Sahyadriya Steels India Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2014-02-12",
  "status": "Strike Off",
  "capital": 40200000
 },
 {
  "number": "U45284KA1992PLC177953",
  "name": "Jaldhara Software Limited",
  "old": "Parvatiya Foods Limited",
  "state": "Karnataka",
  "date": "1992-08-17",
  "status": "Active",
  "capital": 14200000
 },
 {
  "number": "U82471KL2017PTC178090",
  "name": "Bluepeak Trading India Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2017-03-27",
  "status": "Under Liquidation",
  "capital": 45400000
 },
 {
  "number": "U28050GJ2000PTC178227",
  "name": "Rangoliya Chemicals Private Limited",
  "old": "Indrayani Healthcare Private Limited",
  "state": "Gujarat",
  "date": "2000-06-03",
  "status": "Under Liquidation",
  "capital": 45200000
 },
 {
  "number": "U49503GJ2005PTC178364",
  "name": "Devgiri Healthcare Private Limited",
  "old": "Parvatiya Foods Private Limited",
  "state": "Gujarat",
  "date": "2005-09-07",
  "status": "Active",
  "capital": 11600000
 },
 {
  "number": "U28743DL2016PLC178501",
  "name": "Zephyrus Electricals India Limited",
  "old": "",
  "state": "Delhi",
  "date": "2016-03-12",
  "status": "Active",
  "capital": 6600000
 },
 {
  "number": "U96869UP1985PTC178638",
  "name": "Parvatiya Packaging India Private Limited",
  "old": "Aarohan Foods Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1985-05-25",
  "status": "Active",
  "capital": 5400000
 },
 {
  "number": "U72407GJ2001PTC178775",
  "name": "Sahyadriya Foods Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2001-01-09",
  "status": "Under Liquidation",
  "capital": 33700000
 },
 {
  "number": "U83181KL2017PTC178912",
  "name": "Bluepeak Steels Private Limited",
  "old": "",
  "state": "Kerala",
  "date": "2017-06-13",
  "status": "Active",
  "capital": 25700000
 },
 {
  "number": "U75758GJ2022PTC179049",
  "name": "Everline Chemicals (India) Private Limited",
  "old": "",
  "state": "Gujarat",
  "date": "2022-07-28",
  "status": "Active",
  "capital": 19500000
 },
 {
  "number": "U80286UP1986PTC179186",
  "name": "Udayan Steels India Private Limited",
  "old": "Rangoliya Logistics Private Limited",
  "state": "Uttar Pradesh",
  "date": "1986-01-28",
  "status": "Active",
  "capital": 8400000
 },
 {
  "number": "U10262TG1989PTC179323",
  "name": "Quillon Steels Private Limited",
  "old": "",
  "state": "Telangana",
  "date": "1989-12-10",
  "status": "Under Liquidation",
  "capital": 15500000
 },
 {
  "number": "U54312TN2010PTC179460",
  "name": "Orchidale Steels (India) Private Limited",
  "old": "",
  "state": "Tamil Nadu",
  "date": "2010-06-07",
  "status": "Active",
  "capital": 19200000
 },
 {
  "number": "U75012KL1992PLC179597",
  "name": "Bluepeak Agro Limited",
  "old": "",
  "state": "Kerala",
  "date": "1992-11-28",
  "status": "Amalgamated",
  "capital": 36500000
 },
 {
  "number": "U81469RJ2021PTC179734",
  "name": "Sahyadriya Infra India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2021-03-18",
  "status": "Active",
  "capital": 16000000
 },
 {
  "number": "U56181UP1985PTC179871",
  "name": "Nilgirica Packaging Private Limited",
  "old": "Manthan Healthcare Pvt Ltd",
  "state": "Uttar Pradesh",
  "date": "1985-07-25",
  "status": "Amalgamated",
  "capital": 48600000
 },
 {
  "number": "U91585RJ2016PTC180008",
  "name": "Vasundhra Steels India Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "2016-01-05",
  "status": "Active",
  "capital": 2600000
 },
 {
  "number": "U56425UP2021PTC180145",
  "name": "Harbourly Foods Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "2021-12-12",
  "status": "Active",
  "capital": 17000000
 },
 {
  "number": "U35068KA2008PTC180282",
  "name": "Tarangini Chemicals Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2008-08-10",
  "status": "Under Liquidation",
  "capital": 31600000
 },
 {
  "number": "U88446RJ1997PTC180419",
  "name": "Yashodeep Agro Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1997-07-24",
  "status": "Active",
  "capital": 16600000
 },
 {
  "number": "U24342WB1990PLC180556",
  "name": "Yashodeep Foods Limited",
  "old": "Harbourly Electricals Limited",
  "state": "West Bengal",
  "date": "1990-07-03",
  "status": "Under Liquidation",
  "capital": 1300000
 },
 {
  "number": "U94166RJ1997PTC180693",
  "name": "Rangoliya Textiles Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1997-07-21",
  "status": "Active",
  "capital": 24900000
 },
 {
  "number": "U40733RJ1986PTC180830",
  "name": "Vasundhra Agro Private Limited",
  "old": "",
  "state": "Rajasthan",
  "date": "1986-05-16",
  "status": "Strike Off",
  "capital": 24900000
 },
 {
  "number": "U17006TN2015PTC180967",
  "name": "Nilgirica Steels India Private Limited",
  "old": "Bluepeak Chemicals Pvt Ltd",
  "state": "Tamil Nadu",
  "date": "2015-06-27",
  "status": "Strike Off",
  "capital": 47800000
 },
 {
  "number": "U38567GJ1992PLC181104",
  "name": "Manthan Infra Limited",
  "old": "",
  "state": "Gujarat",
  "date": "1992-04-13",
  "status": "Active",
  "capital": 17500000
 },
 {
  "number": "U62592UP1985PTC181241",
  "name": "Westbrooke Steels Private Limited",
  "old": "",
  "state": "Uttar Pradesh",
  "date": "1985-12-21",
  "status": "Amalgamated",
  "capital": 15200000
 },
 {
  "number": "U25671UP2001PTC181378",
  "name": "Westbrooke Infra India Private Limited",
  "old": "Rangoliya Infra Private Limited",
  "state": "Uttar Pradesh",
  "date": "2001-02-23",
  "status": "Active",
  "capital": 4400000
 },
 {
  "number": "U64234WB1998PTC181515",
  "name": "Chandika Textiles Private Limited",
  "old": "",
  "state": "West Bengal",
  "date": "1998-01-04",
  "status": "Active",
  "capital": 4200000
 },
 {
  "number": "U48131KA2018PTC181652",
  "name": "Chandika Textiles Private Limited",
  "old": "",
  "state": "Karnataka",
  "date": "2018-11-04",
  "status": "Active",
  "capital": 45300000
 },
 {
  "number": "U28346DL1997PTC181789",
  "name": "Falconry Software India Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1997-03-11",
  "status": "Active",
  "capital": 12100000
 },
 {
  "number": "U72868GJ2008PLC181926",
  "name": "Devgiri Healthcare India Limited",
  "old": "Yashodeep Infra Limited",
  "state": "Gujarat",
  "date": "2008-03-25",
  "status": "Amalgamated",
  "capital": 9000000
 },
 {
  "number": "U33535DL1998PTC182063",
  "name": "Falconry Software Private Limited",
  "old": "",
  "state": "Delhi",
  "date": "1998-02-05",
  "status": "Active",
  "capital": 35900000
 }
];
