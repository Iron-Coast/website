const MAX_ARTICLES_FREE = 3;
const MAX_ARTICLES_PRO = 6;
const MAX_TICKERS_FREE = 3;

const INDICES_TICKERS = ["SPX", "NAS100", "DJI", "GDAXI", "FTSE", "N225", "HSI", "OBX"];
const FOREX_TICKERS = ["EURUSD", "GBPUSD", "USDJPY", "USDCHF", "AUDUSD", "USDCAD", "NZDUSD"];
const CRYPTO_TICKERS = ["BTCUSD", "ETHUSD", "SOLUSD", "XRPUSD", "ADAUSD", "DOGEUSD", "AVAXUSD"];
const COMMODITIES_TICKERS = ["GOLD", "SILVER", "USOIL", "UKOIL", "NATGAS", "COPPER"];

const EXCHANGE_TICKERS = {
  NASDAQ: ["MSFT", "AAPL", "NVDA", "AMZN", "GOOGL"],
  NYSE: ["JPM", "PG", "KO", "IBM", "DIS"],
  DJI: ["CVX", "XOM", "UNH", "JPM", "V"],
  SSE: ["600036", "601398", "600519"],
  EPA: ["MC", "TTE", "OR"],
  AMS: ["ASML", "PHIA", "INGA"],
  EBR: ["ABI", "KBC", "UCB"],
  ELI: ["EDP", "GALP", "JMT"],
  OSE: ["NOD", "EQNR", "DNB", "NHY", "TEL"],
  XETR: ["SAP", "SIE", "ALV", "DTE", "BAS"],
  OMXSTO: ["INVE-B", "VOLV-B", "ATCO-A", "HM-B", "ERIC-B"],
  OMXC: ["NOVO-B", "DSV", "VWS", "ORSTED", "DANSKE"]
};

// Curated high-volume large-cap pools for dynamic Stock Tip rotation
const TIP_SCAN_POOLS = {
  NASDAQ: ["MSFT", "AAPL", "NVDA", "AMZN", "GOOGL", "META", "TSLA", "AVGO", "COST", "PEP", "AMD", "NFLX", "ADBE", "CSCO", "INTC"],
  NYSE: ["JPM", "PG", "KO", "IBM", "DIS", "JNJ", "MA", "HD", "CVX", "ABBV", "VZ", "BAC", "WMT", "XOM", "UNH"],
  DJI: ["MSFT", "AAPL", "AMZN", "CSCO", "INTC", "CRM", "JPM", "PG", "KO", "IBM", "DIS", "JNJ", "HD", "CVX", "UNH"],
  SSE: ["600036", "601398", "600519", "601857", "601288", "600028", "601988", "601328", "601628", "600900"],
  EPA: ["MC", "TTE", "OR", "RMS", "SAN", "AIR", "SU", "BNP", "EL", "AI", "CS", "DG", "ENGI", "CAP", "KER"],
  AMS: ["ASML", "SHELL", "UNA", "INGA", "ADYEN", "AD", "HEIA", "DSFIR", "KPN", "NN", "PHIA", "MT", "AKZA", "ASMI", "PRX"],
  EBR: ["ABI", "KBC", "ARGX", "UCB", "GBL", "SOLB", "UMG", "AGS", "AED", "COFB", "WDP", "PROX", "UMI", "APAM", "ACKB"],
  ELI: ["BCP", "EDP", "EDPR", "GALP", "JMT", "NOS", "RENE", "SON", "ALTR", "CTT", "EGL", "IBS", "SEM", "COR", "RED"],
  OSE: ["EQNR", "DNB", "TEL", "NHY", "MOWI", "TOM", "VAR", "FRO", "AKRBP", "SUBC", "YAR", "KOG", "SALM", "GSF", "BWLPG"],
  XETR: ["SAP", "SIE", "ALV", "DTE", "BAS", "VOW3", "BMW", "MBG", "DB1", "BAYN", "MUV2", "DPW", "IFX", "RWE", "EOAN"],
  OMXSTO: ["INVE-B", "VOLV-B", "ATCO-A", "HM-B", "ERIC-B", "SAND", "SEB-A", "SHB-A", "SWED-A", "TELIA", "AZN", "ESSITY-B", "HEXA-B", "INTRUM", "SKF-B"],
  OMXC: ["NOVO-B", "DSV", "VWS", "ORSTED", "DANSKE", "PNDORA", "NZYM-B", "CARL-B", "MAERSK-B", "TRYG"]
};

// Expanded CIK Map to ensure all major US tickers skip FMP/Yahoo limits and hit SEC EDGAR direct
const CIK_MAP = {
  NVDA: "0001045810", MSFT: "0000789019", AAPL: "0000320193", AMZN: "0001018724",
  GOOGL: "0001652044", META: "0001326801", TSLA: "0001318605", AVGO: "0001730168",
  COST: "0000909832", PEP: "0000077476", AMD: "0000002488", NFLX: "0001065280",
  ADBE: "0000796343", CSCO: "0000858877", INTC: "0000050863", JPM: "0000019617",
  PG: "0000080424", KO: "0000021344", IBM: "0000051143", DIS: "0001744489",
  JNJ: "0000200406", MA: "0001143155", HD: "0000354908", CVX: "0000093410",
  ABBV: "0001551152", VZ: "0000732712", BAC: "0000070858", WMT: "0000104169",
  XOM: "0000034088", UNH: "0000731766", CRM: "0001108524", MCD: "0000063908",
  CAT: "0000018230", AXP: "0000004962", TRV: "0000086312", BA: "0000012927",
  V: "0001403161"
};

const FULL_INDICES = {
  NASDAQ: [
  "AACG", "AACI", "AACO", "AACP", "AAL", "AAME", "AAOI", "AAON", "AAPG",
  "AAPL", "AARD", "ABAT", "ABCL", "ABEO", "ABLV", "ABNB", "ABOS", "ABSI",
  "ABTC", "ABTS", "ABUS", "ABVC", "ABVX", "ACAA", "ACAD", "ACB", "ACCL",
  "ACCV", "ACDC", "ACET", "ACFN", "ACGC", "ACGL", "ACHC", "ACHV", "ACIC",
  "ACIU", "ACIW", "ACLS", "ACMR", "ACNB", "ACNT", "ACOG", "ACON", "ACRS",
  "ACRV", "ACT", "ACTG", "ACTU", "ACXP", "ADAC", "ADAG", "ADAM", "ADBE",
  "ADBT", "ADEA", "ADGM", "ADI", "ADIL", "ADMA", "ADP", "ADPT", "ADRX",
  "ADSE", "ADSK", "ADTN", "ADUR", "ADUS", "ADV", "ADVB", "ADXN", "AEAQ",
  "AEBI", "AEC", "AEHL", "AEI", "AEIS", "AEMD", "AENT", "AEP", "AERT", "AESP",
  "AETR", "AEVA", "AEYE", "AFCG", "AFJK", "AFRI", "AFRM", "AFYA", "AGCC",
  "AGEN", "AGIO", "AGMB", "AGMH", "AGNC", "AGNT", "AGPU", "AGRZ", "AGYS",
  "AHCO", "AHG", "AHMA", "AIAI", "AIBZ", "AIDX", "AIFA", "AIFC", "AIFF",
  "AIFU", "AIIO", "AIIR", "AIMD", "AIOK", "AIOS", "AIOT", "AIP", "AIRE",
  "AIRG", "AIRJ", "AIRO", "AIRS", "AIRT", "AISP", "AIXI", "AKAM", "AKAN",
  "AKBA", "AKTS", "AKTX", "ALAB", "ALAR", "ALCO", "ALDF", "ALDX", "ALEC",
  "ALF", "ALGM", "ALGN", "ALGS", "ALGT", "ALHC", "ALIS", "ALKS", "ALKT",
  "ALLO", "ALLR", "ALLT", "ALM", "ALMR", "ALMS", "ALMU", "ALNT", "ALNY",
  "ALOV", "ALOY", "ALP", "ALPS", "ALPX", "ALRM", "ALRS", "ALT", "ALTI",
  "ALTO", "ALVO", "ALXO", "ALZN", "AMAC", "AMAL", "AMAN", "AMAT", "AMBA",
  "AMBR", "AMCI", "AMCX", "AMD", "AMGN", "AMIX", "AMKR", "AMLX", "AMOD",
  "AMPG", "AMPH", "AMPL", "AMRN", "AMRO", "AMRX", "AMSC", "AMSF", "AMSS",
  "AMST", "AMTX", "AMZN", "ANAB", "ANDE", "ANGH", "ANGI", "ANGO", "ANIK",
  "ANIP", "ANIX", "ANL", "ANNA", "ANNX", "ANPA", "ANTA", "ANTX", "AOSL",
  "AOUT", "APA", "APAC", "APC", "APEI", "API", "APLD", "APLM", "APMC", "APMD",
  "APOG", "APP", "APPF", "APPN", "APPS", "APRE", "APUR", "APVO", "APWC",
  "APXC", "APXT", "APYX", "AQB", "AQMS", "AQST", "ARAI", "ARAY", "ARBB",
  "ARBE", "ARBK", "ARCB", "ARCC", "ARCI", "ARCL", "ARCT", "ARDX", "AREC",
  "ARGX", "ARHS", "ARKO", "ARKR", "ARM", "AROW", "ARQ", "ARQQ", "ARQT",
  "ARRY", "ARTC", "ARTL", "ARTNA", "ARTV", "ARTW", "ARVN", "ARWR", "ARXS",
  "ASBP", "ASLE", "ASMB", "ASML", "ASND", "ASO", "ASPC", "ASPI", "ASPS",
  "ASRV", "ASST", "ASTC", "ASTE", "ASTH", "ASTI", "ASTL", "ASTS", "ASUR",
  "ASYS", "ATAT", "ATCX", "ATEC", "ATER", "ATEX", "ATGL", "ATHE", "ATHR",
  "ATLC", "ATLO", "ATLQ", "ATLX", "ATNI", "ATOM", "ATOS", "ATPC", "ATRA",
  "ATRC", "ATRO", "ATTO", "ATTT", "ATXG", "ATYR", "AUBN", "AUC", "AUDC",
  "AUGO", "AUID", "AUPH", "AUR", "AURA", "AURE", "AUTL", "AUUD", "AVAH",
  "AVAT", "AVAV", "AVBH", "AVBP", "AVGO", "AVIR", "AVLN", "AVNW", "AVO",
  "AVPT", "AVR", "AVT", "AVTX", "AVX", "AVXL", "AWRE", "AXG", "AXGN", "AXIN",
  "AXNX", "AXON", "AXSM", "AXTI", "AYA", "AYTU", "AZ", "AZI", "AZIO", "AZTA",
  "BACC", "BAER", "BAFN", "BAND", "BANF", "BANL", "BANR", "BANX", "BAOS",
  "BATRA", "BATRK", "BBCI", "BBCP", "BBGI", "BBIO", "BBLG", "BBNX", "BBOT",
  "BBSI", "BCAL", "BCAX", "BCBP", "BCCQ", "BCDA", "BCG", "BCIC", "BCML",
  "BCPC", "BCRX", "BCTX", "BCYC", "BDAI", "BDCI", "BDMD", "BDRX", "BDSX",
  "BDTX", "BEAG", "BEAM", "BEAT", "BEEM", "BEEP", "BELFA", "BELFB", "BENF",
  "BETR", "BFC", "BFRG", "BFRI", "BFST", "BGC", "BGDE", "BGIN", "BGL", "BGLC",
  "BGM", "BGMS", "BHAV", "BHF", "BHRB", "BHST", "BIAF", "BID", "BIDU", "BIIB",
  "BILI", "BIOA", "BIOT", "BIOX", "BIRD", "BIVI", "BIXI", "BIYA", "BJDX",
  "BJRI", "BKHA", "BKNG", "BKR", "BKYI", "BL", "BLBD", "BLDP", "BLIN", "BLIV",
  "BLKB", "BLLN", "BLMN", "BLNE", "BLNK", "BLRK", "BLRX", "BLSM", "BLTE",
  "BLUW", "BLZE", "BLZR", "BMBL", "BMEA", "BMGL", "BMHL", "BMM", "BMMX",
  "BMR", "BMRA", "BMRC", "BMRN", "BNAI", "BNC", "BNGO", "BNKK", "BNR", "BNTC",
  "BNTX", "BODI", "BOF", "BOKF", "BOLD", "BOLT", "BON", "BOOM", "BOSC", "BOT",
  "BOTJ", "BOXL", "BPAC", "BPOP", "BPRN", "BRAG", "BRAI", "BRBI", "BRCB",
  "BREZ", "BRFH", "BRID", "BRKH", "BRKR", "BRLS", "BRLT", "BRNX", "BRTM",
  "BRTX", "BRUN", "BRVE", "BRZE", "BSAA", "BSBK", "BSEM", "BSET", "BSIN",
  "BSP", "BSRR", "BSVN", "BSY", "BTBD", "BTBT", "BTCS", "BTCT", "BTDR",
  "BTLN", "BTMD", "BTOC", "BTQ", "BTSG", "BTTC", "BULL", "BUSE", "BUUU",
  "BVC", "BVFL", "BVS", "BWAY", "BWB", "BWEN", "BWFG", "BWIN", "BWMN", "BXBL",
  "BYAH", "BYFC", "BYND", "BYRN", "BYSI", "BZ", "BZAI", "BZFD", "BZUN",
  "CAAS", "CABA", "CABR", "CAC", "CACC", "CADL", "CAE", "CAES", "CAI", "CAII",
  "CAKE", "CALC", "CALM", "CAMP", "CAMT", "CAN", "CAPN", "CAPR", "CAPS",
  "CAQ", "CAR", "CARE", "CARG", "CARL", "CART", "CASH", "CASS", "CAST",
  "CASY", "CATL", "CATY", "CBAT", "CBC", "CBFV", "CBIO", "CBK", "CBLL",
  "CBNK", "CBRL", "CBRS", "CBSH", "CBUS", "CCAP", "CCAQ", "CCB", "CCBG",
  "CCC", "CCCC", "CCCT", "CCD", "CCEC", "CCEP", "CCG", "CCHH", "CCII", "CCLD",
  "CCNE", "CCOI", "CCSI", "CCTG", "CCXI", "CD", "CDIO", "CDLX", "CDNA",
  "CDNL", "CDNS", "CDRO", "CDT", "CDTG", "CDW", "CDXS", "CDZI", "CDZIP",
  "CEG", "CELC", "CELH", "CELU", "CELZ", "CENN", "CENT", "CENTA", "CENX",
  "CEPF", "CEPL", "CEPO", "CEPS", "CEPV", "CERS", "CERT", "CETX", "CETY",
  "CEVA", "CFBK", "CFFI", "CFFN", "CG", "CGBD", "CGC", "CGCF", "CGEM", "CGEN",
  "CGNT", "CGNX", "CGO", "CGON", "CGTL", "CGTX", "CHA", "CHAI", "CHAR",
  "CHCI", "CHCO", "CHDN", "CHEC", "CHEF", "CHGA", "CHI", "CHKP", "CHMG",
  "CHNR", "CHPG", "CHR", "CHRD", "CHRN", "CHRS", "CHRW", "CHSN", "CHTR",
  "CHW", "CHWM", "CHY", "CHYM", "CIFR", "CIGI", "CIGL", "CIIT", "CINF",
  "CING", "CIRC", "CISO", "CISS", "CIVB", "CJMB", "CLAR", "CLBK", "CLBT",
  "CLDX", "CLFD", "CLGN", "CLIK", "CLIR", "CLLS", "CLMB", "CLMT", "CLNE",
  "CLNN", "CLOV", "CLPS", "CLPT", "CLRB", "CLRO", "CLSK", "CLST", "CLWT",
  "CLYM", "CMCO", "CMCSA", "CMCT", "CME", "CMMB", "CMND", "CMPR", "CMPS",
  "CMPX", "CMRC", "CMTL", "CMTV", "CNCK", "CNDT", "CNET", "CNEY", "CNL",
  "CNOB", "CNSP", "CNSY", "CNTB", "CNTN", "CNTX", "CNTY", "CNVS", "CNXC",
  "CNXN", "CNXU", "COAG", "COCH", "COCO", "COCP", "CODA", "CODX", "COFS",
  "COGT", "COHU", "COIN", "COKE", "COLB", "COLL", "COLM", "COO", "COOT",
  "CORT", "CORZ", "COSM", "COST", "COYA", "CPB", "CPBI", "CPHC", "CPIX",
  "CPOP", "CPRT", "CPSH", "CPSS", "CPZ", "CRAC", "CRAI", "CRAN", "CRAQ",
  "CRBP", "CRBU", "CRCT", "CRDF", "CRDL", "CRDO", "CRE", "CRESY", "CREX",
  "CRGO", "CRIS", "CRMD", "CRML", "CRMT", "CRNC", "CRNT", "CRON", "CROX",
  "CRSP", "CRSR", "CRTO", "CRUS", "CRVL", "CRVO", "CRVS", "CRWD", "CRWS",
  "CRWV", "CSAI", "CSBR", "CSCO", "CSGP", "CSHR", "CSIQ", "CSPI", "CSQ",
  "CSTE", "CSTL", "CSWC", "CSX", "CTAA", "CTAS", "CTBI", "CTKB", "CTMX",
  "CTNM", "CTNT", "CTOR", "CTRM", "CTRN", "CTSH", "CTSO", "CTW", "CTXR",
  "CTY", "CUB", "CUE", "CULP", "CUPR", "CURI", "CURR", "CURX", "CUVL", "CV",
  "CVBF", "CVCO", "CVGI", "CVKD", "CVLT", "CVRX", "CVV", "CWBC", "CWCO",
  "CWD", "CWST", "CXAI", "CXDO", "CXII", "CYAB", "CYCU", "CYN", "CYPH",
  "CYRX", "CYTK", "CZFS", "CZNC", "CZR", "CZWI", "DAAQ", "DAIC", "DAIO",
  "DAKT", "DARE", "DASH", "DAVE", "DAVI", "DBCA", "DBGI", "DBVT", "DBX",
  "DCBO", "DCGO", "DCOY", "DCTH", "DCX", "DDI", "DDOG", "DEFT", "DERM",
  "DETX", "DFDV", "DFLI", "DFNS", "DFSC", "DFTX", "DGICA", "DGICB", "DGII",
  "DGNX", "DGXX", "DH", "DHC", "DIBS", "DIOD", "DJCO", "DJT", "DKI", "DKNG",
  "DLHC", "DLO", "DLPN", "DLTH", "DLTR", "DLXY", "DMAA", "DMAC", "DMII",
  "DMRA", "DMRC", "DNLI", "DNMX", "DNTH", "DNUT", "DOCU", "DOGZ", "DOMH",
  "DOO", "DORM", "DOX", "DOYU", "DPRO", "DPU", "DPZ", "DRDB", "DRH", "DRIO",
  "DRK", "DRMA", "DRS", "DRTS", "DRUG", "DRVN", "DSAC", "DSC", "DSGN", "DSGR",
  "DSGX", "DSP", "DSWL", "DSY", "DTCX", "DTI", "DTIL", "DTSQ", "DTSS", "DTST",
  "DUKR", "DUO", "DUOL", "DUOT", "DVLT", "DWSN", "DWTX", "DXCM", "DXLG",
  "DXPE", "DXR", "DXST", "DYAI", "DYN", "DYNC", "DYOR", "EBAY", "EBC", "EBMT",
  "EBON", "ECBK", "ECHO", "ECOR", "ECPG", "ECX", "EDBL", "EDHL", "EDIT",
  "EDRY", "EDSA", "EDTK", "EDUC", "EEFT", "EEIQ", "EFOI", "EFSC", "EFSI",
  "EFTY", "EGAN", "EGBN", "EGHA", "EGHT", "EH", "EHGO", "EHLD", "EHTH",
  "EIKN", "EJH", "ELAB", "ELBM", "ELDN", "ELE", "ELMT", "ELOG", "ELOX",
  "ELPW", "ELTK", "ELTX", "ELUT", "ELVA", "ELVN", "ELVR", "ELWT", "EMAT",
  "EMBC", "EMIS", "EML", "EMPD", "ENGN", "ENGS", "ENLT", "ENLV", "ENPH",
  "ENRD", "ENSC", "ENSG", "ENTA", "ENTG", "ENTX", "ENVB", "ENVX", "EOCN",
  "EOLS", "EOSE", "EPOW", "EPRX", "EPSM", "EPSN", "EQ", "EQIX", "EQPT",
  "ERAS", "ERIC", "ERIE", "ERII", "ERNA", "ESCA", "ESEA", "ESLA", "ESLT",
  "ESOA", "ESQ", "ESTA", "ESYN", "ETON", "ETOR", "ETRA", "ETS", "EU", "EUDA",
  "EURK", "EVAX", "EVCM", "EVER", "EVGN", "EVGO", "EVLV", "EVO", "EVOX",
  "EVRG", "EWAV", "EWBC", "EWTX", "EXC", "EXE", "EXEL", "EXFY", "EXLS",
  "EXOZ", "EXPE", "EXPO", "EXTR", "EXYN", "EYE", "EYPT", "EZGO", "EZPW",
  "EZRA", "FA", "FABC", "FAC", "FACT", "FAMI", "FANG", "FAST", "FATE", "FATN",
  "FBDT", "FBGL", "FBIO", "FBIZ", "FBLA", "FBLG", "FBNC", "FBYD", "FCAP",
  "FCBC", "FCCO", "FCDH", "FCEL", "FCFS", "FCHL", "FCNCA", "FCUV", "FDBC",
  "FDMM", "FDMT", "FDSB", "FDUS", "FEAM", "FEBO", "FEIM", "FELE", "FEMY",
  "FENC", "FER", "FERA", "FFAI", "FFBC", "FFIN", "FFIV", "FFR", "FGBI", "FGC",
  "FGI", "FGII", "FGL", "FHB", "FHTX", "FIBK", "FIEE", "FIGR", "FIGX", "FINW",
  "FIP", "FISI", "FISN", "FISV", "FIVE", "FIVN", "FIZZ", "FJDI", "FKWL",
  "FLD", "FLEX", "FLGT", "FLL", "FLNA", "FLNC", "FLNT", "FLSC", "FLUX",
  "FLWS", "FLX", "FLXS", "FLY", "FLYE", "FLYW", "FMAC", "FMAO", "FMBH",
  "FMFC", "FMNB", "FMST", "FNGR", "FNKO", "FNLC", "FNRN", "FNUC", "FNWB",
  "FNWD", "FOCL", "FOFO", "FORM", "FORR", "FORTY", "FOSL", "FOX", "FOXA",
  "FOXF", "FOXX", "FRAF", "FRBA", "FRBT", "FRD", "FRGT", "FRHC", "FRME",
  "FRMI", "FRMM", "FRNM", "FROG", "FRPH", "FRPT", "FRSH", "FRST", "FRSX",
  "FRTT", "FRVO", "FSBC", "FSBW", "FSHP", "FSLR", "FSLY", "FSTR", "FSUN",
  "FSV", "FTAI", "FTCI", "FTDR", "FTEK", "FTFT", "FTH", "FTHA", "FTHM",
  "FTLF", "FTNT", "FTRE", "FUFU", "FULC", "FULT", "FUNC", "FUND", "FUSB",
  "FUSE", "FUTU", "FVAV", "FVCB", "FVN", "FWAC", "FWDI", "FWONA", "FWONK",
  "FWRD", "FWRG", "FXAC", "FXHO", "FXNC", "GABC", "GAIA", "GAIN", "GALT",
  "GAME", "GANX", "GASS", "GAUZ", "GBDC", "GBFH", "GBLI", "GCBC", "GCGR",
  "GCL", "GCMG", "GCT", "GCTK", "GDC", "GDEV", "GDHG", "GDRX", "GDS", "GDTC",
  "GDYN", "GECC", "GEG", "GEHC", "GELS", "GEMI", "GEN", "GENB", "GENK",
  "GEOS", "GERN", "GEVO", "GFAI", "GFS", "GFUZ", "GGAL", "GGR", "GH", "GHRS",
  "GHXI", "GIBO", "GIFT", "GIGM", "GIII", "GILD", "GILT", "GIPR", "GITS",
  "GIW", "GIX", "GIXI", "GLAD", "GLBE", "GLBS", "GLE", "GLIBA", "GLIBK",
  "GLND", "GLNG", "GLOO", "GLPI", "GLRE", "GLSI", "GLUE", "GLXG", "GLXY",
  "GMAB", "GMEX", "GMHS", "GMM", "GNLN", "GNLX", "GNPX", "GNSS", "GNTA",
  "GNTX", "GO", "GOAI", "GOGO", "GOOD", "GOOG", "GOOGL", "GOSS", "GOVX",
  "GOW", "GP", "GPAC", "GPAT", "GPCR", "GPRE", "GPRO", "GRAB", "GRAL", "GRAN",
  "GRCE", "GRDX", "GRFS", "GRI", "GRML", "GRNQ", "GROW", "GRPN", "GRRR",
  "GRSD", "GRVY", "GRWG", "GSAT", "GSBC", "GSHD", "GSHR", "GSIT", "GSIW",
  "GSM", "GSRF", "GSRV", "GSUN", "GT", "GTBP", "GTEC", "GTEN", "GTERA",
  "GTIM", "GTLB", "GTM", "GTX", "GUAC", "GURE", "GUTS", "GVH", "GWAV", "GWRS",
  "GXAI", "GYGY", "GYRE", "GYRO", "HACQ", "HAFC", "HAIN", "HALO", "HAO",
  "HAPN", "HAS", "HAVA", "HBAN", "HBCP", "HBIO", "HBNB", "HBNC", "HBT",
  "HCAC", "HCAI", "HCAT", "HCHL", "HCIC", "HCKT", "HCM", "HCMA", "HCSG",
  "HCTI", "HCWB", "HDL", "HDRN", "HDSN", "HELE", "HELP", "HEPS", "HERE",
  "HERZ", "HFBL", "HFFG", "HFWA", "HGBL", "HHS", "HIFS", "HIHO", "HIMX",
  "HIND", "HIT", "HITI", "HIVE", "HKPD", "HLIT", "HLMN", "HLNE", "HLP",
  "HLXC", "HMH", "HMR", "HNNA", "HNRG", "HNST", "HNVR", "HODO", "HOFT",
  "HOLO", "HON", "HONA", "HOOD", "HOPE", "HOUR", "HOVR", "HOWL", "HPAI",
  "HPK", "HQ", "HQI", "HQY", "HRMY", "HROW", "HRTX", "HRZN", "HSAI", "HSCS",
  "HSDT", "HSIC", "HST", "HSTM", "HTCO", "HTCR", "HTFL", "HTHT", "HTLD",
  "HTLM", "HTO", "HTOO", "HTZ", "HUBC", "HUBG", "HUCK", "HUDI", "HUHU",
  "HUIZ", "HUMA", "HURA", "HURC", "HURN", "HUT", "HVMC", "HWBK", "HWC",
  "HWKN", "HXHX", "HYFM", "HYFT", "HYMC", "HYNE", "HYPD", "HYPR", "IA",
  "IACO", "IACQ", "IAM", "IART", "IBAC", "IBCP", "IBEX", "IBG", "IBIO",
  "IBKR", "IBRX", "ICCC", "ICCM", "ICFI", "ICG", "ICHR", "ICLR", "ICMB",
  "ICON", "ICU", "ICUI", "IDAC", "IDAI", "IDCC", "IDN", "IDXX", "IDYA",
  "IEAG", "IESC", "IFBD", "IFRX", "IGAC", "IGIC", "IHRT", "III", "IIIV",
  "IKT", "ILAG", "ILLU", "ILMN", "ILPT", "IMA", "IMCC", "IMCR", "IMDX",
  "IMKTA", "IMMP", "IMMR", "IMMX", "IMNM", "IMNN", "IMOS", "IMPP", "IMRN",
  "IMRX", "IMSR", "IMTE", "IMTX", "IMUX", "IMVT", "IMXI", "INAB", "INAC",
  "INBK", "INBS", "INBX", "INCR", "INCY", "INDB", "INDI", "INDP", "INDV",
  "INEO", "INGN", "INHD", "INIO", "INKT", "INLF", "INM", "INMB", "INMD",
  "INNV", "INO", "INOD", "INSE", "INSG", "INSM", "INTA", "INTC", "INTG",
  "INTJ", "INTR", "INTS", "INTU", "INTZ", "INV", "INVA", "INVE", "INVZ",
  "IOND", "IONR", "IONS", "IOSP", "IOTR", "IOVA", "IPAR", "IPDN", "IPFX",
  "IPGP", "IPHA", "IPHX", "IPM", "IPSC", "IPST", "IPVV", "IPW", "IPWR", "IPX",
  "IPXG", "IQ", "IQMX", "IQST", "IRD", "IRDM", "IREN", "IRHO", "IRIX", "IRLA",
  "IRMD", "IRON", "IRTC", "IRWD", "ISBA", "ISNR", "ISPC", "ISPR", "ISRG",
  "ISTR", "ITG", "ITHA", "ITIC", "ITOC", "ITRI", "ITRN", "IVA", "IVDA", "IVF",
  "IVVD", "IXHL", "IZEA", "IZM", "JACK", "JAGX", "JAKK", "JANX", "JATT",
  "JAZZ", "JBDI", "JBHT", "JBIO", "JBLU", "JBSS", "JCAP", "JCSE", "JCTC",
  "JD", "JDZG", "JEM", "JF", "JFIN", "JFU", "JG", "JJSF", "JKHY", "JL",
  "JLHL", "JMSB", "JONE", "JOUT", "JOYY", "JRSH", "JRVR", "JSPR", "JTAI",
  "JTTT", "JUNS", "JVA", "JWEL", "JXG", "JYD", "JYNT", "JZ", "JZXN", "KALA",
  "KALU", "KARD", "KARO", "KAZR", "KBON", "KBSX", "KC", "KCHV", "KDK", "KDP",
  "KE", "KEEL", "KELYA", "KELYB", "KEQU", "KEYY", "KFFB", "KFII", "KG",
  "KGEI", "KIDS", "KIDZ", "KINS", "KITT", "KLAC", "KLIC", "KLRA", "KLRS",
  "KLTR", "KLXE", "KMB", "KMDA", "KMRK", "KMTS", "KNDI", "KNSA", "KOD",
  "KOPN", "KOSS", "KOYN", "KPLT", "KPRX", "KPTI", "KRAQ", "KRKR", "KRMD",
  "KRNT", "KRNY", "KROS", "KRRO", "KRSA", "KRT", "KRUS", "KRYS", "KSCP",
  "KSPI", "KTCC", "KTOS", "KTTA", "KTWO", "KURA", "KUST", "KVHI", "KXIN",
  "KYIV", "KYMR", "KYNB", "KYTX", "KZIA", "LAB", "LABT", "LAES", "LAFA",
  "LAKE", "LAMR", "LAND", "LARK", "LASE", "LASR", "LATA", "LAUR", "LAWR",
  "LBGJ", "LBRX", "LBTYA", "LBTYB", "LBTYK", "LCCC", "LCFY", "LCID", "LCNB",
  "LCU", "LCUT", "LE", "LECO", "LEDS", "LEE", "LEGH", "LEGN", "LENZ", "LEXX",
  "LFAC", "LFCR", "LFMD", "LFS", "LFST", "LFTO", "LFUS", "LFVN", "LFWD",
  "LGCL", "LGHL", "LGIH", "LGN", "LGND", "LGO", "LGVN", "LHAI", "LHSW", "LI",
  "LICN", "LIDR", "LIEN", "LIF", "LIFE", "LILA", "LILAK", "LIME", "LIMN",
  "LIN", "LINC", "LIND", "LINE", "LINK", "LIQT", "LITE", "LITS", "LIVE",
  "LIVN", "LKFN", "LKFT", "LKQ", "LKSP", "LLYVA", "LLYVK", "LMAT", "LMB",
  "LMNR", "LMRI", "LNAI", "LNKS", "LNSR", "LNT", "LNTH", "LNZA", "LOAN",
  "LOBO", "LOCO", "LOGI", "LONA", "LOOP", "LOPE", "LOT", "LOVE", "LPAA",
  "LPBB", "LPCN", "LPCV", "LPLA", "LPTH", "LQDA", "LQDT", "LRCX", "LRE",
  "LRMR", "LSAK", "LSBK", "LSCC", "LSE", "LSTA", "LSTR", "LTBR", "LTGO",
  "LTGR", "LTRN", "LTRX", "LUCD", "LUCY", "LULU", "LUMN", "LUNG", "LUNR",
  "LVLU", "LVO", "LWAC", "LWAY", "LWLG", "LX", "LXEH", "LXEO", "LXRX", "LYCA",
  "LYEL", "LYFT", "LYTS", "LZ", "LZMH", "MAAS", "MACI", "MAGH", "MAKO",
  "MAMA", "MAMO", "MANH", "MAR", "MARA", "MASK", "MASS", "MAT", "MATH",
  "MATW", "MAYS", "MAZE", "MB", "MBAI", "MBBC", "MBIN", "MBIO", "MBLY",
  "MBOT", "MBRX", "MBUU", "MBVI", "MBWM", "MBX", "MCAH", "MCBS", "MCFT",
  "MCGA", "MCHB", "MCHP", "MCHX", "MCRB", "MCRI", "MCTA", "MDAI", "MDB",
  "MDBH", "MDCX", "MDGL", "MDIA", "MDLN", "MDLZ", "MDRR", "MDWD", "MDXG",
  "MDXH", "MEDP", "MEDS", "MEGL", "MELI", "MENS", "MEOH", "MERC", "MESH",
  "MESO", "META", "METC", "METCB", "MEVO", "MF", "MFI", "MFIC", "MFIN", "MFP",
  "MGEE", "MGIH", "MGN", "MGNI", "MGNX", "MGPI", "MGRC", "MGRT", "MGRX",
  "MGTX", "MGX", "MGYR", "MIAC", "MIDD", "MIND", "MIRA", "MIRM", "MIST",
  "MITK", "MKDW", "MKLY", "MKSI", "MKTW", "MKTX", "MKZR", "MLAA", "MLAB",
  "MLCI", "MLCO", "MLEC", "MLGO", "MLKN", "MLTX", "MLYS", "MMED", "MMSI",
  "MMTX", "MMYT", "MNDO", "MNDR", "MNDY", "MNKD", "MNOV", "MNPR", "MNRO",
  "MNSB", "MNSBP", "MNST", "MNTK", "MNTS", "MNY", "MOB", "MOBI", "MOBX",
  "MODD", "MOLN", "MOMO", "MORN", "MOVE", "MPAA", "MPB", "MPLT", "MPWR", "MQ",
  "MRAM", "MRBK", "MRCO", "MRCY", "MRDN", "MREO", "MRKR", "MRLN", "MRM",
  "MRNA", "MRNO", "MRTN", "MRVI", "MRVL", "MRX", "MSAI", "MSBI", "MSEX",
  "MSFT", "MSGM", "MSGY", "MSLE", "MSS", "MSTR", "MTAK", "MTC", "MTCH",
  "MTEK", "MTEN", "MTEX", "MTLS", "MTRX", "MTSI", "MTVA", "MU", "MUZE",
  "MVBF", "MVIS", "MVST", "MWC", "MWH", "MWYN", "MXCT", "MXL", "MYFW", "MYGN",
  "MYPS", "MYRG", "MYSE", "MYSZ", "MYX", "MZTI", "NA", "NAAS", "NAGE", "NAII",
  "NAKA", "NAMI", "NAMM", "NAMS", "NANO", "NATH", "NATR", "NAUT", "NAVI",
  "NAVN", "NB", "NBBK", "NBIS", "NBIX", "NBN", "NBP", "NBRG", "NBTB", "NBTX",
  "NCEL", "NCEW", "NCI", "NCMI", "NCNA", "NCNO", "NCO", "NCPL", "NCRA", "NCT",
  "NCTY", "NDAQ", "NDLS", "NDRA", "NDSN", "NECB", "NEGG", "NEO", "NEOG",
  "NEON", "NEOV", "NEPH", "NERV", "NESR", "NEUP", "NEWT", "NEXM", "NEXN",
  "NEXR", "NEXT", "NFE", "NFLX", "NGEN", "NGNE", "NHIV", "NHP", "NHTC",
  "NICE", "NICM", "NIKI", "NIPG", "NIU", "NIVF", "NIXX", "NKLR", "NKSH",
  "NKTR", "NKTX", "NMAD", "NMFC", "NMIH", "NMP", "NMRA", "NMRK", "NMTC", "NN",
  "NNBR", "NNDM", "NNE", "NNNN", "NNOX", "NODK", "NOEM", "NOMA", "NOVT",
  "NPAC", "NPCE", "NPT", "NRC", "NRDS", "NRIM", "NRIX", "NRSN", "NRXP",
  "NSAI", "NSIT", "NSLR", "NSPR", "NSSC", "NSYS", "NTAP", "NTCL", "NTCT",
  "NTES", "NTGR", "NTHI", "NTIC", "NTLA", "NTNX", "NTRA", "NTRB", "NTRP",
  "NTRS", "NTSK", "NTWK", "NTWO", "NUAI", "NUCL", "NUR", "NUTX", "NUWE",
  "NVAX", "NVCR", "NVCT", "NVDA", "NVEC", "NVMI", "NVNO", "NVTS", "NVX",
  "NWBI", "NWCL", "NWE", "NWFL", "NWGL", "NWL", "NWPX", "NWS", "NWSA", "NWTG",
  "NXAT", "NXDR", "NXGL", "NXH", "NXL", "NXPI", "NXPL", "NXST", "NXT", "NXTC",
  "NXTS", "NXTT", "NXXT", "NYAX", "NYXH", "OABI", "OACC", "OBA", "OBAI",
  "OBIO", "OBT", "OBX", "OCC", "OCCI", "OCFC", "OCG", "OCGN", "OCLT", "OCS",
  "OCSL", "OCTV", "OCUL", "ODD", "ODFL", "ODTX", "ODYS", "OESX", "OFAL",
  "OFIX", "OFLX", "OFS", "OGI", "OHAC", "OIG", "OIM", "OIO", "OKTA", "OKUR",
  "OKYO", "OLB", "OLED", "OLLI", "OLMA", "OLOX", "OM", "OMAB", "OMCL", "OMDA",
  "OMER", "OMEX", "OMH", "OMSE", "ON", "ONB", "ONC", "ONCH", "ONCO", "ONCY",
  "ONDS", "ONEG", "ONEN", "ONEW", "ONFO", "ONMD", "OPAD", "OPAL", "OPBK",
  "OPCH", "OPEN", "OPI", "OPK", "OPNW", "OPRA", "OPRT", "OPRX", "OPTH",
  "OPTX", "OPXS", "ORBS", "ORGO", "ORIC", "ORIO", "ORIQ", "ORKA", "ORKT",
  "ORLY", "ORMP", "ORRF", "OSBC", "OSIS", "OSPN", "OSPR", "OSS", "OST",
  "OSUR", "OSW", "OTEX", "OTGA", "OTLK", "OTLY", "OTTR", "OUST", "OVBC",
  "OVID", "OVLY", "OWLS", "OXBR", "OXLC", "OXSQ", "OYSE", "OZK", "PAAC",
  "PACB", "PACH", "PAGP", "PAHC", "PAL", "PALI", "PALO", "PAMT", "PANL",
  "PANW", "PARA", "PARK", "PASG", "PASW", "PATK", "PAVM", "PAVS", "PAX",
  "PAXG", "PAYO", "PAYP", "PAYS", "PAYX", "PBAM", "PBFS", "PBHC", "PBK",
  "PBLS", "PBM", "PBYI", "PC", "PCAP", "PCAR", "PCB", "PCLA", "PCRX", "PCSA",
  "PCT", "PCTY", "PCVX", "PCYO", "PDD", "PDEX", "PDFS", "PDLB", "PDSB",
  "PDYN", "PEBK", "PEBO", "PECE", "PECO", "PEGA", "PENG", "PENN", "PEP",
  "PEPG", "PERI", "PESI", "PETS", "PETZ", "PFAI", "PFG", "PFIS", "PFSA",
  "PFX", "PGAC", "PGC", "PGEN", "PGNY", "PGY", "PHAR", "PHAT", "PHIO", "PHOE",
  "PHOS", "PHUN", "PHVS", "PI", "PICS", "PIII", "PKBK", "PKOH", "PLAB",
  "PLAY", "PLBC", "PLBL", "PLBY", "PLCE", "PLCI", "PLMK", "PLMR", "PLPC",
  "PLRX", "PLRZ", "PLSE", "PLSM", "PLTK", "PLTR", "PLUG", "PLUR", "PLUS",
  "PLUT", "PLXS", "PLYX", "PMA", "PMAX", "PMCB", "PMEC", "PMN", "PMTR",
  "PMTS", "PMVP", "PN", "PNBK", "PNRG", "PNTG", "POCI", "PODC", "PODD",
  "POET", "POLA", "POLE", "POM", "PONO", "PONY", "POOL", "POWI", "POWL",
  "POWW", "PPBT", "PPC", "PPCB", "PPHC", "PPIH", "PPLI", "PPSI", "PPTA",
  "PRAA", "PRAX", "PRCH", "PRCT", "PRDO", "PRE", "PRFX", "PRGS", "PRHI",
  "PRLD", "PRME", "PROF", "PROK", "PROP", "PROV", "PRPL", "PRPO", "PRQR",
  "PRSO", "PRTA", "PRTH", "PRTS", "PRVA", "PRZO", "PSEC", "PSHG", "PSIG",
  "PSIX", "PSMT", "PSNL", "PSNY", "PSNYW", "PSQL", "PTAC", "PTC", "PTCT",
  "PTEN", "PTGX", "PTLE", "PTLO", "PTN", "PTON", "PTOR", "PTRN", "PUBM",
  "PULM", "PURR", "PUSA", "PVLA", "PWCM", "PWP", "PWRL", "PXLW", "PXS",
  "PYPD", "PYPL", "PYXS", "PZZA", "QADR", "QBTS", "QCLS", "QCOM", "QCRH",
  "QDEL", "QFIN", "QH", "QLYS", "QMCO", "QMLS", "QNBC", "QNME", "QNRX",
  "QNST", "QNT", "QNTM", "QQQX", "QRHC", "QS", "QSEA", "QSI", "QTEX", "QTI",
  "QTRX", "QTTB", "QUBT", "QUCY", "QUIK", "QUMS", "QURE", "QVCG", "QXL",
  "RACC", "RACD", "RADX", "RAIL", "RAIN", "RAND", "RANG", "RANI", "RAPP",
  "RARE", "RAVE", "RAYA", "RBB", "RBBN", "RBCAA", "RBKB", "RBNE", "RCAT",
  "RCBC", "RCEL", "RCKT", "RCKY", "RCMT", "RCON", "RCT", "RDAC", "RDAG",
  "RDCM", "RDGT", "RDHL", "RDI", "RDIB", "RDNT", "RDNW", "RDVT", "RDWR",
  "RDZN", "REAL", "REAX", "REBN", "RECT", "REFI", "REFR", "REG", "REGN",
  "REKR", "RELL", "RELY", "RENT", "RENX", "REPL", "RETO", "REVB", "REYN",
  "RFAI", "RFAM", "RFIL", "RGC", "RGCO", "RGEN", "RGLD", "RGNX", "RGP", "RGS",
  "RGTI", "RIBB", "RICK", "RIGL", "RILY", "RIME", "RIOT", "RIVN", "RJET",
  "RKDA", "RKLB", "RKTO", "RLAY", "RLMD", "RLYB", "RMBI", "RMBS", "RMCF",
  "RMCO", "RMIX", "RML", "RMNI", "RMR", "RMSG", "RMTI", "RNA", "RNAC", "RNAQ",
  "RNAZ", "RNGT", "RNTX", "RNTZ", "RNW", "RNXT", "ROAD", "ROC", "ROCK",
  "ROIV", "ROKU", "ROMA", "ROOT", "ROP", "ROST", "RPAY", "RPD", "RPGL",
  "RPID", "RPRX", "RR", "RRBI", "RREV", "RRGB", "RRR", "RSSS", "RSVR", "RTAC",
  "RTB", "RTSN", "RUBI", "RUM", "RUN", "RUSHA", "RUSHB", "RVMD", "RVSB",
  "RVSN", "RWAY", "RXRX", "RXST", "RXT", "RYAAY", "RYET", "RYM", "RYOJ",
  "RYTM", "RZAI", "RZLT", "RZLV", "SAAQ", "SABR", "SABS", "SAFT", "SAFX",
  "SAGT", "SAIA", "SAIC", "SAIH", "SAIL", "SAIQ", "SAMG", "SANA", "SANG",
  "SANM", "SATL", "SBAC", "SBC", "SBCF", "SBET", "SBFG", "SBFM", "SBGI",
  "SBLK", "SBRA", "SBUX", "SCAG", "SCAT", "SCHL", "SCII", "SCKT", "SCLX",
  "SCNI", "SCNX", "SCOR", "SCPQ", "SCSC", "SCTX", "SCWO", "SCYX", "SCZM",
  "SDA", "SDGR", "SDHI", "SDOT", "SEAT", "SEDG", "SEED", "SEER", "SEGG",
  "SEIC", "SELF", "SENEA", "SENEB", "SENS", "SEPN", "SERA", "SERV", "SEV",
  "SEVN", "SEZL", "SFBC", "SFD", "SFHG", "SFIX", "SFM", "SFNC", "SFST",
  "SFWL", "SGA", "SGC", "SGHT", "SGLD", "SGLY", "SGML", "SGMT", "SGP", "SGRX",
  "SGRY", "SHAZ", "SHBI", "SHC", "SHEN", "SHFS", "SHIM", "SHIP", "SHLS",
  "SHMD", "SHOE", "SHOO", "SHOP", "SHOT", "SHPH", "SIBN", "SIDU", "SIEB",
  "SIFY", "SIGA", "SIGI", "SILC", "SILO", "SIMA", "SIMO", "SINT", "SION",
  "SIRI", "SITM", "SJ", "SKHY", "SKIN", "SKWD", "SKYA", "SKYE", "SKYQ",
  "SKYW", "SKYX", "SLAB", "SLBT", "SLDB", "SLDE", "SLDP", "SLE", "SLGB",
  "SLGL", "SLM", "SLMT", "SLN", "SLNG", "SLNH", "SLRC", "SLS", "SLSN", "SLXN",
  "SMBC", "SMCI", "SMID", "SMMT", "SMPL", "SMSI", "SMTC", "SMTI", "SMTK",
  "SMX", "SMXT", "SNAL", "SND", "SNDK", "SNDL", "SNDX", "SNES", "SNEX",
  "SNFCA", "SNGX", "SNOA", "SNPS", "SNT", "SNTG", "SNTI", "SNWV", "SNY",
  "SOCA", "SOFI", "SOGP", "SOHU", "SOLS", "SONM", "SONO", "SOPH", "SORA",
  "SORN", "SOTK", "SOUN", "SOWG", "SPAI", "SPCB", "SPCX", "SPEG", "SPFI",
  "SPHL", "SPOK", "SPPL", "SPRB", "SPRC", "SPRO", "SPRY", "SPSC", "SPT",
  "SPTX", "SPWH", "SPWR", "SQFT", "SRAD", "SRBK", "SRCE", "SRPT", "SRRK",
  "SRTA", "SRTM", "SRTS", "SRZN", "SSAC", "SSBI", "SSEA", "SSII", "SSM",
  "SSNC", "SSP", "SSRM", "SSTI", "SSYS", "STAA", "STAK", "STBA", "STEP",
  "STEX", "STFS", "STGW", "STHO", "STI", "STIM", "STKE", "STKH", "STKS",
  "STLD", "STLN", "STNE", "STOK", "STRA", "STRL", "STRO", "STRR", "STRT",
  "STRZ", "STTK", "STX", "SUGP", "SUIG", "SUJA", "SUMA", "SUNE", "SUNS",
  "SUPN", "SUPX", "SURG", "SVA", "SVAQ", "SVC", "SVCC", "SVCO", "SVIA",
  "SVIV", "SVRA", "SVRE", "SVRN", "SWAG", "SWBI", "SWIM", "SWKS", "SWMR",
  "SWRD", "SWVL", "SXTC", "SXTP", "SY", "SYBT", "SYM", "SYNA", "SYPR", "SYRE",
  "SZZL", "TACH", "TACO", "TACT", "TANH", "TAOP", "TAOX", "TARA", "TARS",
  "TASK", "TATT", "TAVI", "TAYD", "TBBK", "TBCH", "TBCV", "TBLA", "TBLD",
  "TC", "TCBK", "TCBS", "TCGX", "TCMD", "TCOM", "TCPC", "TCRT", "TCRX", "TCX",
  "TCXB", "TDAC", "TDIC", "TDTH", "TDUP", "TDWD", "TEAD", "TEAM", "TECH",
  "TECX", "TELA", "TELO", "TEM", "TENB", "TENX", "TER", "TFSL", "TGHL", "TGL",
  "TGTX", "TH", "THCH", "THEO", "THFF", "THH", "THRM", "THRY", "TIGO", "TIGR",
  "TIL", "TILE", "TIPT", "TITN", "TJGC", "TKLF", "TKNO", "TLAC", "TLF",
  "TLIH", "TLN", "TLNC", "TLPH", "TLRY", "TLS", "TLSA", "TLSI", "TLX", "TMC",
  "TMCI", "TMCR", "TMDX", "TMS", "TMTS", "TMUS", "TNDM", "TNGX", "TNMG",
  "TNON", "TNXP", "TNYA", "TOMZ", "TONX", "TOP", "TORO", "TOUR", "TOWN",
  "TOYO", "TPCS", "TPG", "TPST", "TRAW", "TRAX", "TRBG", "TRDA", "TREE",
  "TREO", "TRGS", "TRI", "TRIB", "TRIP", "TRMB", "TRMD", "TRMK", "TRNR",
  "TRNS", "TRON", "TROO", "TROW", "TRS", "TRSG", "TRST", "TRT", "TRUG",
  "TRUP", "TRVG", "TRVI", "TRXB", "TSAT", "TSBK", "TSCO", "TSEM", "TSHA",
  "TSLA", "TSSI", "TTAN", "TTD", "TTEC", "TTEK", "TTGT", "TTMI", "TTRX",
  "TTWO", "TULP", "TURB", "TUSK", "TVA", "TVAI", "TVGN", "TVIV", "TVRD",
  "TVTX", "TW", "TWAV", "TWFG", "TWG", "TWIN", "TWLV", "TWST", "TXG", "TXMD",
  "TXN", "TXRH", "TYGO", "TYRA", "TZOO", "UAL", "UBCP", "UBSI", "UCAR",
  "UCFI", "UCL", "UCTT", "UEIC", "UFCS", "UFG", "UFPI", "UFPT", "UG", "UK",
  "ULBI", "ULCC", "ULH", "ULTA", "UMBF", "UNB", "UNCY", "UNIT", "UNTY",
  "UONE", "UONEK", "UPB", "UPBD", "UPC", "UPLD", "UPST", "UPWK", "UPXI",
  "URBN", "URGN", "UROY", "USAR", "USAU", "USCB", "USDE", "USEA", "USGO",
  "USIO", "USLM", "UTHR", "UTMD", "UTSI", "UVSP", "UXIN", "UYSC", "UZX",
  "VABK", "VAI", "VALN", "VALU", "VANI", "VBIO", "VBNK", "VC", "VCEL", "VCIG",
  "VCRE", "VCTR", "VCYT", "VECO", "VEEA", "VEEE", "VELO", "VEON", "VERA",
  "VERI", "VERU", "VERX", "VFF", "VFS", "VGAS", "VHC", "VHCP", "VHUB", "VIAV",
  "VICR", "VINP", "VIOT", "VIP", "VIR", "VIRC", "VISN", "VITL", "VIVK",
  "VIVO", "VIVS", "VKTX", "VLGEA", "VLOS", "VLY", "VMAR", "VMD", "VMET",
  "VNCE", "VNDA", "VNET", "VNME", "VNOM", "VOD", "VOGX", "VOR", "VOXR", "VRA",
  "VRAX", "VRCA", "VRDN", "VREX", "VRM", "VRNS", "VRRM", "VRSK", "VRSN",
  "VRTX", "VRXA", "VS", "VSA", "VSAT", "VSEC", "VSNT", "VSTM", "VTGN", "VTIX",
  "VTRS", "VTSI", "VTVT", "VUZI", "VVOS", "VWAV", "VYGR", "WABC", "WAFD",
  "WAFDP", "WAFU", "WASH", "WATR", "WATT", "WAVE", "WAY", "WB", "WBTN",
  "WBUY", "WCCB", "WCT", "WDAY", "WDC", "WDFC", "WEN", "WENN", "WERN", "WEST",
  "WETH", "WETO", "WEYS", "WFCF", "WFF", "WFRD", "WGS", "WHF", "WHLR", "WHWK",
  "WIMI", "WINA", "WING", "WIX", "WKHS", "WKSP", "WLCO", "WLDN", "WLDS",
  "WLFC", "WLII", "WLTH", "WMG", "WMT", "WNEB", "WNW", "WOK", "WOOF", "WORX",
  "WQEY", "WRAP", "WRD", "WRLD", "WSBC", "WSBF", "WSBK", "WSC", "WSE", "WSFS",
  "WSHP", "WSTN", "WTBA", "WTF", "WTFC", "WTG", "WTW", "WULF", "WVE", "WVVI",
  "WW", "WWD", "WXM", "WYFI", "WYHG", "WYNN", "XAIR", "XBIO", "XBIT", "XBP",
  "XCBE", "XCH", "XCUR", "XE", "XEL", "XELB", "XENE", "XERS", "XFOR", "XGN",
  "XHG", "XHLD", "XIII", "XLAB", "XLO", "XMAX", "XMTR", "XNCR", "XNDU",
  "XNET", "XOS", "XP", "XPEL", "XPON", "XRAY", "XRPN", "XRTX", "XRX", "XSLL",
  "XTER", "XTIA", "XTLB", "XWEL", "XXII", "YAAS", "YARW", "YB", "YDDL",
  "YDES", "YDKG", "YFOR", "YHC", "YHGJ", "YHNA", "YI", "YIBO", "YICC", "YJ",
  "YMAT", "YMT", "YORW", "YOUL", "YQ", "YSWY", "YSXT", "YTRA", "YXT", "YYAI",
  "Z", "ZBAO", "ZBIO", "ZBRA", "ZCMD", "ZD", "ZDAI", "ZENA", "ZEO", "ZG",
  "ZION", "ZJK", "ZJYL", "ZKIN", "ZKP", "ZLAB", "ZM", "ZNB", "ZNTL", "ZOOZ",
  "ZS", "ZSQR", "ZSTK", "ZTG", "ZUMZ", "ZURA", "ZVRA", "ZYBT", "ZYME"
],
NYSE: [
  "A", "AA", "AAC", "AADX", "AAMI", "AAP", "AAT", "AAUC", "ABBV", "ABCB",
  "ABEV", "ABG", "ABM", "ABR", "ABT", "ABX", "ACCO", "ACEL", "ACH", "ACHR",
  "ACI", "ACM", "ACN", "ACP", "ACR", "ACRE", "ACV", "AD", "ADC", "ADCT",
  "ADIG", "ADM", "ADNT", "ADT", "ADX", "AEE", "AEG", "AEM", "AEO", "AER",
  "AERO", "AES", "AESI", "AEXA", "AFB", "AFG", "AFL", "AG", "AGBK", "AGCO",
  "AGD", "AGI", "AGL", "AGM", "AGM.A", "AGO", "AGRO", "AGX", "AHR", "AHRT",
  "AHT", "AI", "AIG", "AII", "AIIA", "AIN", "AIO", "AIR", "AIT", "AIV", "AIZ",
  "AJG", "AKA", "AKO.A", "AKO.B", "AKR", "ALB", "ALC", "ALG", "ALH", "ALIT",
  "ALK", "ALL", "ALLE", "ALLY", "ALSN", "ALTG", "ALUB", "ALV", "ALX", "AM",
  "AMBP", "AMBQ", "AMC", "AMCR", "AME", "AMG", "AMH", "AMN", "AMP", "AMPX",
  "AMPY", "AMR", "AMRC", "AMRZ", "AMT", "AMTB", "AMTD", "AMTM", "AMWL", "AN",
  "ANDG", "ANET", "ANF", "ANGX", "ANRO", "ANVS", "AOD", "AOMR", "AON", "AORT",
  "AOS", "AP", "APAM", "APD", "APG", "APH", "APLE", "APO", "APTV", "AQN",
  "AR", "ARCO", "ARDC", "ARDT", "ARE", "ARES", "ARI", "ARIS", "ARL", "ARLO",
  "ARMK", "AROC", "ARR", "ARW", "ARX", "AS", "ASA", "ASAN", "ASB", "ASBH",
  "ASC", "ASG", "ASGI", "ASH", "ASIC", "ASIX", "ASPN", "ASR", "ASX", "ATEN",
  "ATHM", "ATI", "ATMU", "ATO", "ATR", "ATS", "AU", "AUB", "AUNA", "AVA",
  "AVBC", "AVD", "AVEX", "AVK", "AVNT", "AVTR", "AVY", "AWF", "AWI", "AWK",
  "AWP", "AWR", "AX", "AXP", "AXR", "AXS", "AXTA", "AYI", "AZN", "AZO",
  "AZUL", "AZZ", "B", "BA", "BABA", "BAC", "BAH", "BAK", "BALL", "BALY",
  "BAM", "BANC", "BAP", "BARK", "BAX", "BB", "BBAI", "BBAR", "BBD", "BBDC",
  "BBDO", "BBN", "BBT", "BBUC", "BBVA", "BBW", "BBWI", "BBY", "BC", "BCAT",
  "BCC", "BCE", "BCH", "BCO", "BCS", "BCSF", "BCSS", "BCX", "BDC", "BDJ",
  "BDN", "BDX", "BE", "BEBE", "BEKE", "BEN", "BEPC", "BETA", "BF.A", "BF.B",
  "BFAM", "BFH", "BFLY", "BFS", "BG", "BGB", "BGH", "BGR", "BGS", "BGSF",
  "BGSI", "BGT", "BGX", "BGY", "BH", "BH.A", "BHC", "BHE", "BHK", "BHP",
  "BHR", "BHV", "BHVN", "BIII", "BILL", "BIO", "BIO.B", "BIPC", "BIRK", "BIT",
  "BJ", "BKD", "BKE", "BKH", "BKKT", "BKSY", "BKT", "BKU", "BKV", "BLCO",
  "BLDR", "BLK", "BLND", "BLSH", "BLW", "BLX", "BMA", "BME", "BMEZ", "BMI",
  "BMN", "BMNR", "BMO", "BMY", "BN", "BNED", "BNL", "BNT", "BNY", "BOBS",
  "BOC", "BOE", "BOH", "BOOT", "BORR", "BOW", "BOX", "BP", "BPRE", "BR",
  "BRBR", "BRC", "BRCC", "BRK.A", "BRK.B", "BRO", "BROS", "BRSL", "BRSP",
  "BRT", "BRW", "BRX", "BSAC", "BSL", "BST", "BSTZ", "BSX", "BTE", "BTGO",
  "BTI", "BTO", "BTT", "BTU", "BTX", "BTZ", "BUD", "BUI", "BUR", "BURL", "BV",
  "BVN", "BW", "BWA", "BWG", "BWIV", "BWLP", "BWMX", "BWXT", "BX", "BXC",
  "BXDC", "BXMT", "BXP", "BXSL", "BY", "BYD", "C", "CAAP", "CABO", "CACI",
  "CAF", "CAG", "CAH", "CAL", "CALX", "CALY", "CANG", "CARR", "CARS", "CAT",
  "CATO", "CAVA", "CB", "CBAN", "CBL", "CBNA", "CBRE", "CBT", "CBU", "CBZ",
  "CC", "CCI", "CCIF", "CCJ", "CCK", "CCL", "CCM", "CCS", "CCU", "CCZ", "CDE",
  "CDLR", "CDP", "CDRE", "CE", "CEE", "CEPU", "CF", "CFG", "CFND", "CFR",
  "CGAU", "CHCT", "CHD", "CHE", "CHGG", "CHH", "CHMI", "CHPT", "CHT", "CHWY",
  "CI", "CIA", "CIEN", "CIG", "CIG.C", "CII", "CIM", "CINT", "CION", "CL",
  "CLB", "CLBR", "CLDT", "CLF", "CLH", "CLPR", "CLS", "CLVT", "CLW", "CLX",
  "CM", "CMBT", "CMC", "CMCM", "CMDB", "CMG", "CMI", "CMP", "CMRE", "CMS",
  "CMTG", "CNA", "CNC", "CNF", "CNH", "CNI", "CNK", "CNM", "CNMD", "CNNE",
  "CNO", "CNP", "CNQ", "CNR", "CNS", "CNX", "CODI", "COF", "COHR", "COLD",
  "COMP", "CON", "COOK", "COP", "COPL", "COR", "COSO", "COTY", "COUR", "CP",
  "CPA", "CPAC", "CPAY", "CPF", "CPK", "CPNG", "CPRI", "CPS", "CPT", "CR",
  "CRBG", "CRC", "CRCL", "CRD.A", "CRD.B", "CRGY", "CRH", "CRI", "CRK", "CRL",
  "CRM", "CRS", "CRT", "CSL", "CSQR", "CSR", "CSTM", "CSV", "CSW", "CTEV",
  "CTO", "CTOS", "CTRE", "CTRI", "CTS", "CTVA", "CUBE", "CUBI", "CURB",
  "CURV", "CUZ", "CVE", "CVEO", "CVI", "CVLG", "CVNA", "CVS", "CVSA", "CVX",
  "CW", "CWEN", "CWH", "CWK", "CWT", "CX", "CXM", "CXT", "CXW", "CYD", "CYH",
  "D", "DAC", "DAL", "DAN", "DAO", "DAR", "DAVA", "DB", "DBD", "DBI", "DBL",
  "DCH", "DCI", "DCO", "DCOM", "DD", "DDD", "DDL", "DE", "DEA", "DEC", "DECK",
  "DEI", "DELL", "DEO", "DFH", "DFIN", "DG", "DGAC", "DGX", "DHF", "DHI",
  "DHR", "DHT", "DHX", "DIN", "DINO", "DIS", "DK", "DKS", "DLB", "DLR", "DLX",
  "DLY", "DMA", "DMB", "DMC", "DMO", "DNA", "DNOW", "DNP", "DOC", "DOCN",
  "DOCS", "DOLE", "DOUG", "DOV", "DOW", "DPC", "DPG", "DQ", "DRD", "DRI",
  "DSL", "DSM", "DSU", "DSX", "DT", "DTE", "DTF", "DTM", "DUK", "DV", "DVA",
  "DVN", "DX", "DXC", "DXYZ", "DY", "E", "EAF", "EARN", "EAT", "EBF", "EBS",
  "EC", "ECAT", "ECC", "ECG", "ECL", "ECO", "ECVT", "ED", "EDD", "EDF", "EDN",
  "EDU", "EE", "EEA", "EFC", "EFOR", "EFR", "EFT", "EFX", "EFXT", "EG", "EGO",
  "EGP", "EGY", "EHC", "EHI", "EIC", "EIG", "EIX", "EL", "ELAN", "ELF",
  "ELPC", "ELS", "ELV", "EMA", "EMBJ", "EMD", "EME", "EMF", "EMN", "EMO",
  "EMR", "ENB", "ENHA", "ENIC", "ENOV", "ENR", "ENS", "ENVA", "EOD", "EOG",
  "EOI", "EOS", "EOT", "EPAC", "EPAM", "EPC", "EPD", "EPR", "EPRT", "EQBK",
  "EQH", "EQNR", "EQS", "EQT", "ERO", "EROC", "EROK", "ES", "ESAB", "ESE",
  "ESI", "ESNT", "ESRT", "ESS", "ESTC", "ETB", "ETD", "ETG", "ETJ", "ETN",
  "ETO", "ETR", "ETSS", "ETSY", "ETV", "ETW", "ETX", "ETY", "EVAC", "EVC",
  "EVEX", "EVF", "EVG", "EVH", "EVMN", "EVN", "EVR", "EVT", "EVTC", "EVTL",
  "EW", "EXG", "EXK", "EXP", "EXPD", "EXR", "F", "FAF", "FBIN", "FBK", "FBP",
  "FBRT", "FC", "FCBM", "FCF", "FCN", "FCPT", "FCRS", "FCX", "FDS", "FDX",
  "FDXF", "FE", "FEDU", "FENG", "FERG", "FET", "FF", "FFA", "FG", "FHI",
  "FHN", "FICO", "FIG", "FIGS", "FINS", "FINV", "FIRY", "FIS", "FITB", "FIX",
  "FLC", "FLG", "FLNG", "FLO", "FLOC", "FLR", "FLS", "FLUT", "FMC", "FMN",
  "FMS", "FMX", "FMY", "FN", "FNB", "FND", "FNF", "FNV", "FOA", "FOF", "FOIL",
  "FOR", "FOUR", "FPH", "FPI", "FPS", "FR", "FRA", "FRO", "FRT", "FSCO",
  "FSK", "FSM", "FSS", "FSSL", "FT", "FTHY", "FTI", "FTK", "FTRA", "FTS",
  "FTV", "FTW", "FUBO", "FUL", "FUN", "FVR", "FVRR", "G", "GAB", "GAM", "GAP",
  "GATX", "GBAB", "GBCI", "GBX", "GCO", "GCTS", "GCV", "GD", "GDDY", "GDL",
  "GDO", "GDOT", "GDV", "GE", "GEF", "GEF.B", "GENI", "GEO", "GEV", "GF",
  "GFF", "GFI", "GFL", "GFR", "GGB", "GGG", "GGT", "GGZ", "GHC", "GHG", "GHM",
  "GHY", "GIB", "GIC", "GIL", "GIS", "GJO", "GJP", "GJR", "GJS", "GJT",
  "GKOS", "GL", "GLAS", "GLED", "GLOB", "GLW", "GM", "GME", "GMED", "GMRS",
  "GNE", "GNK", "GNL", "GNRC", "GNT", "GNW", "GOF", "GOLD", "GOLF", "GOOS",
  "GOTU", "GPC", "GPGI", "GPI", "GPK", "GPMT", "GPN", "GPOR", "GPRK", "GRBK",
  "GRC", "GRDN", "GRMN", "GRND", "GRNT", "GROV", "GRX", "GS", "GSBD", "GSK",
  "GSL", "GTES", "GTN", "GTN.A", "GTY", "GUG", "GUT", "GVA", "GWRE", "GWW",
  "GXO", "H", "HAE", "HAFN", "HAL", "HASI", "HAWK", "HAYW", "HBB", "HBM",
  "HCA", "HCC", "HCI", "HD", "HDB", "HE", "HEI", "HEI.A", "HEQ", "HESM",
  "HFRO", "HG", "HGLB", "HGTY", "HGV", "HHH", "HIG", "HII", "HIMS", "HIO",
  "HIPO", "HIW", "HIX", "HKD", "HL", "HLF", "HLI", "HLIO", "HLLY", "HLN",
  "HLT", "HMC", "HMN", "HMY", "HNGE", "HNI", "HOG", "HOMB", "HOS", "HOV",
  "HP", "HPE", "HPP", "HPQ", "HQH", "HQL", "HR", "HRB", "HRI", "HRL", "HRTG",
  "HSBC", "HSHP", "HSY", "HTB", "HTD", "HTGC", "HTH", "HTT", "HUBB", "HUBS",
  "HUM", "HUN", "HUYA", "HVT", "HVT.A", "HWM", "HXL", "HY", "HYI", "HYT",
  "HZO", "IAG", "IBM", "IBN", "IBP", "IBTA", "ICE", "ICL", "IDA", "IDE",
  "IDT", "IEX", "IFF", "IFN", "IFS", "IGA", "IGD", "IGI", "IGR", "IH", "IHG",
  "IHS", "IIF", "IIIN", "IIM", "IIPR", "IMAX", "INFQ", "INFY", "ING", "INGM",
  "INGR", "INN", "INR", "INSP", "INSW", "INVH", "INVX", "IONQ", "IOT", "IP",
  "IPI", "IQI", "IQV", "IR", "IRAB", "IRM", "IRS", "IRT", "ISD", "IT", "ITGR",
  "ITT", "ITW", "IVAI", "IVR", "IVT", "IVZ", "IX", "J", "JACS", "JAN", "JBGS",
  "JBI", "JBL", "JBS", "JBTM", "JCE", "JCI", "JEF", "JELD", "JENA", "JFR",
  "JGH", "JHI", "JHS", "JHX", "JILL", "JKS", "JLL", "JLS", "JMIA", "JMKE",
  "JMM", "JNJ", "JOBY", "JOE", "JOF", "JPM", "JQC", "JRI", "JRS", "JXN",
  "KAI", "KB", "KBDC", "KBH", "KBR", "KD", "KEN", "KEP", "KEX", "KEY", "KEYS",
  "KF", "KFRC", "KFY", "KGC", "KGS", "KHC", "KIM", "KIO", "KKR", "KLAR",
  "KLC", "KMI", "KMPR", "KMT", "KMX", "KN", "KNF", "KNSL", "KNTK", "KNX",
  "KO", "KODK", "KOP", "KOS", "KPET", "KR", "KRC", "KREF", "KRG", "KRMN",
  "KRO", "KRSP", "KSS", "KT", "KTB", "KTF", "KVUE", "KVYO", "KWR", "KWY",
  "KYN", "L", "LAC", "LAD", "LADR", "LANV", "LAR", "LAW", "LAZ", "LB", "LBRT",
  "LCII", "LCLN", "LDI", "LDOS", "LEA", "LEN", "LEN.B", "LEO", "LEU", "LEVI",
  "LFT", "LGI", "LH", "LHX", "LII", "LION", "LITB", "LLY", "LMND", "LMT",
  "LNC", "LND", "LNG", "LNN", "LOAR", "LOB", "LOCL", "LOMA", "LOW", "LPG",
  "LPL", "LPX", "LRN", "LSPD", "LTC", "LTH", "LTM", "LU", "LUCK", "LUV",
  "LUXE", "LVS", "LVWR", "LW", "LXFR", "LXP", "LXU", "LYB", "LYG", "LYNX",
  "LYV", "LZB", "LZM", "M", "MA", "MAA", "MAC", "MAGN", "MAIN", "MAIR", "MAN",
  "MANE", "MANU", "MAS", "MATV", "MATX", "MAX", "MBC", "MBGL", "MBI", "MC",
  "MCB", "MCD", "MCI", "MCK", "MCN", "MCO", "MCS", "MCY", "MD", "MDA", "MDT",
  "MDU", "MEC", "MED", "MEGI", "MEI", "MET", "MFA", "MFC", "MFG", "MFM", "MG",
  "MGA", "MGF", "MGM", "MGY", "MH", "MHD", "MHF", "MHK", "MHO", "MIAX",
  "MICC", "MIN", "MIR", "MITT", "MIY", "MKC", "MKC.V", "MKL", "MLI", "MLM",
  "MLP", "MLR", "MMD", "MMI", "MMM", "MMS", "MMT", "MMU", "MNSO", "MNTN",
  "MO", "MOD", "MOG.A", "MOG.B", "MOGU", "MOH", "MOS", "MOV", "MP", "MPA",
  "MPC", "MPT", "MPV", "MQY", "MRK", "MRP", "MRSH", "MS", "MSA", "MSB", "MSC",
  "MSCI", "MSD", "MSDL", "MSGE", "MSGK.V", "MSGR.V", "MSGS", "MSI", "MSIF",
  "MSM", "MT", "MTAL", "MTB", "MTD", "MTDR", "MTG", "MTH", "MTN", "MTNE",
  "MTR", "MTRN", "MTUS", "MTW", "MTX", "MTZ", "MUA", "MUC", "MUFG", "MUJ",
  "MUR", "MUSA", "MUX", "MWA", "MX", "MXE", "MXF", "MYE", "MYI", "MYN",
  "MZYX", "NABL", "NAC", "NAD", "NAN", "NAT", "NATL", "NAZ", "NBB", "NBHC",
  "NBR", "NBXG", "NC", "NCA", "NCDL", "NCLH", "NCV", "NCZ", "NDMO", "NE",
  "NEA", "NEE", "NEM", "NET", "NEU", "NEXA", "NFG", "NFJ", "NGG", "NGS",
  "NGVC", "NGVT", "NHI", "NI", "NIC", "NIE", "NIM", "NIO", "NIQ", "NJR",
  "NKE", "NKX", "NL", "NLOP", "NLY", "NMAI", "NMAX", "NMCO", "NMG", "NMI",
  "NMR", "NMS", "NMT", "NMZ", "NNI", "NNN", "NNY", "NOA", "NOAH", "NOC",
  "NOG", "NOK", "NOMD", "NOV", "NOW", "NP", "NPB", "NPCT", "NPK", "NPKI",
  "NPO", "NPV", "NPWR", "NRDY", "NREF", "NRG", "NRGV", "NRK", "NRP", "NRT",
  "NSC", "NSP", "NTB", "NTR", "NTST", "NU", "NUE", "NUS", "NUV", "NUVB",
  "NUW", "NVG", "NVGS", "NVO", "NVR", "NVRI", "NVS", "NVST", "NVT", "NWAX",
  "NWG", "NWN", "NX", "NXDT", "NXE", "NXG", "NXP", "NXRT", "NYC", "NYT",
  "NZF", "O", "OBDC", "OC", "OCAC", "ODC", "OEC", "OFG", "OFRM", "OGC", "OGE",
  "OGG", "OGN", "OGS", "OHI", "OI", "OIA", "OII", "OIS", "OKE", "OKLO", "OLN",
  "OLP", "OMC", "OMF", "ONIT", "ONL", "ONON", "ONT", "ONTO", "OOMA", "OPFI",
  "OPLN", "OPP", "OPTU", "OPY", "OR", "ORA", "ORC", "ORCL", "ORI", "ORN",
  "OSCR", "OSG", "OSK", "OTAI", "OTF", "OTIS", "OUT", "OVV", "OWL", "OWLT",
  "OXM", "OXY", "P", "PAAS", "PAC", "PACK", "PACS", "PAG", "PAGS", "PAI",
  "PAII", "PAM", "PAR", "PARR", "PATH", "PAXS", "PAY", "PAYC", "PB", "PBA",
  "PBF", "PBH", "PBI", "PBR", "PBT", "PCF", "PCG", "PCM", "PCN", "PCOR",
  "PCQ", "PD", "PDCC", "PDI", "PDM", "PDO", "PDS", "PDT", "PDX", "PEB", "PEG",
  "PEN", "PEO", "PEW", "PFE", "PFGC", "PFL", "PFLT", "PFN", "PFS", "PFSI",
  "PG", "PGP", "PGR", "PGZ", "PH", "PHG", "PHI", "PHIN", "PHK", "PHM", "PHR",
  "PII", "PIM", "PINE", "PINS", "PIPR", "PJT", "PK", "PKE", "PKG", "PKX",
  "PL", "PLD", "PLGO", "PLNT", "PLOW", "PLUN", "PM", "PML", "PMM", "PMO",
  "PMT", "PNAQ", "PNC", "PNFP", "PNI", "PNNT", "PNR", "PNW", "POR", "POST",
  "PPG", "PPL", "PPT", "PR", "PRG", "PRGO", "PRI", "PRIM", "PRKS", "PRLB",
  "PRM", "PRMB", "PRSU", "PRU", "PS", "PSA", "PSBD", "PSFE", "PSN", "PSO",
  "PSQH", "PSTL", "PSUS", "PSX", "PTY", "PUK", "PUMP", "PVH", "PWR", "PXED",
  "PYT", "Q", "QGEN", "QLEP", "QRED", "QSR", "QTWO", "QUAD", "QXO", "R", "RA",
  "RAC", "RACE", "RAL", "RAMP", "RBA", "RBC", "RBLX", "RBRK", "RC", "RCI",
  "RCL", "RCS", "RCUS", "RDDT", "RDN", "RDW", "RDY", "REF", "RELX", "RERE",
  "RES", "REX", "REXR", "REZI", "RF", "RFI", "RFL", "RFM", "RFMZ", "RGA",
  "RGR", "RGT", "RH", "RHI", "RHLD", "RHP", "RIG", "RIO", "RITM", "RIV",
  "RJF", "RKT", "RL", "RLI", "RLJ", "RLTY", "RM", "RMD", "RMI", "RMM", "RMMZ",
  "RMT", "RNG", "RNGR", "RNR", "RNST", "ROG", "ROK", "ROL", "RPC", "RPM",
  "RPT", "RQI", "RRC", "RRX", "RS", "RSF", "RSG", "RSI", "RSKD", "RTO", "RTX",
  "RVI", "RVII", "RVLV", "RVT", "RVTY", "RWT", "RXO", "RY", "RYAM", "RYAN",
  "RYN", "RYZ", "S", "SA", "SABA", "SAC", "SAFE", "SAGU", "SAH", "SAM",
  "SAMO", "SAN", "SAP", "SAR", "SARO", "SB", "SBH", "SBI", "SBR", "SBS",
  "SBSI", "SBSW", "SBXE", "SCCO", "SCD", "SCHW", "SCI", "SCL", "SCM", "SD",
  "SDHC", "SDHY", "SDRL", "SE", "SECZ", "SEG", "SEI", "SES", "SF", "SFBS",
  "SFL", "SG", "SGHC", "SGI", "SGU", "SHAK", "SHEL", "SHG", "SHO", "SHW",
  "SI", "SID", "SIG", "SII", "SIND", "SITC", "SITE", "SJM", "SJT", "SKE",
  "SKIL", "SKM", "SKT", "SKY", "SKYD", "SKYH", "SLB", "SLF", "SLG", "SLGN",
  "SLQT", "SLVM", "SM", "SMA", "SMBK", "SMC", "SMFG", "SMG", "SMHI", "SMP",
  "SMR", "SMRT", "SMWB", "SN", "SNA", "SNAP", "SNDA", "SNDR", "SNN", "SNOW",
  "SNX", "SO", "SOBO", "SOC", "SOLV", "SON", "SONY", "SOR", "SOS", "SOUL",
  "SPB", "SPCE", "SPE", "SPG", "SPGI", "SPH", "SPHR", "SPIR", "SPMC", "SPNT",
  "SPOT", "SPRU", "SPXC", "SPXX", "SQM", "SQNS", "SR", "SRE", "SRFM", "SRG",
  "SRI", "SRL", "SRV", "SSB", "SSD", "SSL", "SSMR", "SST", "SSTK", "ST",
  "STAG", "STC", "STDN", "STE", "STEM", "STEW", "STG", "STK", "STLA", "STM",
  "STN", "STNG", "STT", "STUB", "STVN", "STWD", "STZ", "SU", "SUI", "SUNB",
  "SUPV", "SUZ", "SVV", "SW", "SWK", "SWX", "SWZ", "SXC", "SXI", "SXT", "SYF",
  "SYK", "SYY", "T", "TAC", "TAK", "TAL", "TALO", "TAP", "TAP.A", "TBBB",
  "TBI", "TBN", "TCBX", "TCI", "TD", "TDAY", "TDC", "TDF", "TDG", "TDOC",
  "TDS", "TDW", "TDY", "TE", "TECK", "TEI", "TEL", "TEN", "TEO", "TEVA",
  "TEX", "TFC", "TFII", "TFIN", "TFPM", "TFX", "TG", "TGE", "TGLS", "TGS",
  "TGT", "THC", "THG", "THO", "THQ", "THW", "TIC", "TIMB", "TISI", "TJX",
  "TK", "TKC", "TKO", "TKR", "TLK", "TLYS", "TM", "TME", "TMO", "TNC", "TNET",
  "TNK", "TNL", "TOL", "TOST", "TPB", "TPC", "TPL", "TPR", "TPVG", "TR",
  "TRAD", "TRAK", "TRC", "TREX", "TRGP", "TRIN", "TRLV", "TRN", "TRNO",
  "TROX", "TRP", "TRTX", "TRU", "TRV", "TS", "TSI", "TSLX", "TSM", "TSN",
  "TSQ", "TT", "TTAM", "TTC", "TTE", "TTI", "TU", "TUYA", "TV", "TVC", "TVE",
  "TWI", "TWLO", "TWN", "TX", "TXNM", "TXT", "TY", "TYG", "TYL", "U", "UA",
  "UAA", "UAMY", "UBER", "UBS", "UCB", "UDR", "UE", "UFI", "UGI", "UGP",
  "UHAL", "UHAL.B", "UHS", "UHT", "UI", "UIS", "UL", "ULS", "UMC", "UMH",
  "UNF", "UNFI", "UNH", "UNM", "UNP", "UP", "UPS", "URI", "USA", "USB",
  "USFD", "USNA", "USPH", "UTF", "UTI", "UTL", "UTZ", "UVE", "UVV", "UWMC",
  "V", "VAC", "VAL", "VALE", "VATE", "VBF", "VCV", "VCX", "VECA", "VEEV",
  "VEL", "VET", "VFC", "VG", "VGI", "VGM", "VGNT", "VHI", "VIA", "VICI",
  "VII", "VIK", "VIPS", "VIRT", "VIST", "VIV", "VKQ", "VLN", "VLO", "VLRS",
  "VLT", "VLTO", "VMC", "VMI", "VMO", "VMRK", "VNO", "VNT", "VOYA", "VOYG",
  "VPG", "VPV", "VRT", "VRTS", "VSH", "VST", "VSTS", "VSXY", "VTEX", "VTMX",
  "VTN", "VTOL", "VTR", "VTS", "VVR", "VVV", "VVX", "VYLR", "VYX", "VZ", "W",
  "WAB", "WAL", "WAT", "WBI", "WBX", "WCC", "WCN", "WD", "WDI", "WDS", "WEA",
  "WEC", "WELL", "WENC", "WEX", "WF", "WFC", "WFG", "WGO", "WH", "WHD", "WHG",
  "WHK", "WHR", "WIA", "WIT", "WIW", "WK", "WKC", "WLK", "WLY", "WLYB", "WM",
  "WMB", "WMK", "WMS", "WNC", "WOLF", "WOR", "WPAC", "WPC", "WPM", "WPP",
  "WRB", "WRBY", "WS", "WSM", "WSO", "WSO.B", "WST", "WT", "WTI", "WTM",
  "WTRG", "WTS", "WTTR", "WU", "WWW", "WY", "XFLH", "XFLT", "XHR", "XOM",
  "XPER", "XPEV", "XPO", "XPOF", "XPRO", "XRN", "XTND", "XXI", "XYF", "XYL",
  "XYZ", "XZO", "YALA", "YCY", "YELP", "YETI", "YEXT", "YMM", "YOU", "YPF",
  "YRD", "YSG", "YSS", "YUM", "YUMC", "ZBH", "ZEPP", "ZETA", "ZGN", "ZH",
  "ZIM", "ZIP", "ZKH", "ZTO", "ZTR", "ZTS", "ZVIA", "ZWS"
],
DJI: [
  "GS", "CAT", "MSFT", "AMGN", "UNH", "V", "TRV", "AAPL", "JPM", "SHW", "HD",
  "GOOGL", "AXP", "JNJ", "IBM", "MCD", "AMZN", "CRM", "CVX", "HON", "NVDA",
  "BA", "MMM", "PG", "MRK", "WMT", "CSCO", "DIS", "KO", "NKE"
],
  SSE: ["600036", "601398", "600519", "601857", "601288", "600028", "601988", "601328", "601628", "600900"],
  EURONEXT: ["ASML", "TTE", "OR", "MC", "AI", "ENGI", "SAN", "SU", "BNP", "ABI", "DSM", "PHIA"],
  OSE: [
    "2020", "5PG", "AASB", "ABG", "ACED", "ADS", "AFG", "AGLX", "AKAST", "AKER", "AKBM", "AKRBP", "AKSO", "AKOBO", "AKVA",
    "ALNG", "ANDF", "APR", "ABTEC", "AQUA", "ARCH", "ABS", "AFISH", "AZT", "AFK", "ARR", "ATEA", "ASA", "AURG", "AUSS",
    "AUTO", "ACR", "AIX", "B2I", "BAKKA", "BALT", "BARRA", "BCS", "BINT", "BEWI", "BIEN", "BSP", "BNOR", "BOHUS", "BONHR",
    "BOR", "BORR", "BRG", "BOUV", "BRUT", "BWE", "BWLPG", "BWO", "BMA", "CADLR", "CAMBI", "CAPT", "CAPSL", "CAVEN", "CRNA",
    "CLOUD", "CMBTO", "CODE", "COSH", "CONTX", "CYVIZ", "DVD", "DELIA", "DSRT", "DNB", "DNO", "DOFG", "DDRIL", "EAM", "EIOF",
    "ELK", "ELABS", "ELMRA", "ELO", "ENDUR", "ENERG", "ENSU", "ENTRA", "ENVIP", "EQNR", "EQVA", "EPR", "EXTX", "DFENS", "FFSB",
    "FRO", "GENO", "GENT", "GIGA", "GJF", "GOLDR", "GEOS", "GOD", "GEM", "GSF", "GRONG", "GKP", "GYL", "HAFNI", "HGSB",
    "HAV", "HKY", "HAVI", "HERMA", "HEX", "HPUR", "HSHP", "HBC", "HUDL", "HDLY", "HUNT", "HYPRO", "HYN", "HAUTO", "HSPG",
    "ISLAX", "IDEX", "INDCT", "INIFY", "ININ", "INSTA", "IWS", "IOX", "ITERA", "JACK", "JIN", "JAREN", "KLDVK", "KID", "KIT",
    "KCC", "KOMPL", "KOA", "KOG", "KMAR", "KRAB", "LSG", "LIFE", "LINK", "LOKO", "LUMI", "LYTIX", "MVW", "MGN", "MDATA",
    "MEDI", "MELG", "MORLD", "MOWI", "MPCC", "MPCES", "MULTI", "MAS", "NAPA", "NAVA", "NKR", "NEL", "NEXT", "NISB", "NORAM",
    "NORBT", "NCOD", "NORCO", "NORDH", "NOAP", "NOFIN", "NOHAL", "NOM", "NOD", "NTG", "NORSE", "NHY", "NTI", "NSKOG", "NORTH",
    "NOL", "NAS", "NBX", "NOSN", "NRC", "NYKD", "OBSRV", "OCEAN", "OSUN", "ODL", "ODF", "ODFB", "OTL", "OKEA", "OET",
    "OMC", "OMDA", "ONCIN", "ORK", "OTEC", "OTOVO", "OUTLT", "PEN", "PLSV", "PARB", "PLGC", "PLCAN", "PSE", "PNOR", "PEXIP",
    "PHO", "POLAR", "POL", "PLT", "PUBLI", "PRS", "PROT", "PROXI", "PYRUM", "QEC", "REACH", "REFL", "RIVER", "ROGS", "ROMER",
    "ROM", "SDSD", "SAGA", "SALM", "SALME", "SATS", "SCANA", "SCATC", "SEA1", "ENH", "SBO", "SNTIA", "SNM", "SKAND", "SKUE",
    "SMOP", "SOFTX", "SWON", "SOGN", "STECH", "SOMA", "SOFF", "SB68", "MING", "SB1NO", "MORG", "SBNOR", "SPOG", "SNOR", "SPOL",
    "HELG", "NONG", "RING", "SOAG", "STST", "SNI", "STB", "STRO", "SUBC", "TECH", "TEKNA", "TEL", "TGS", "KING", "TRMED",
    "TINDE", "TOM", "TRSB", "VEI", "VEND", "VTURA", "VISTN", "VOIM", "VVL", "VOW", "VAR", "WAWI", "WSTEP", "WEST", "WWI",
    "WWIB", "XPLRA", "YAR", "ZAL", "ZAP", "ZLNA", "ZENA"
  ],
 EPA: [
  "74SW", "AB", "ABCA", "ABEO", "ABNX", "ABVX", "ABLD", "ABO", "ACAN", "AC",
  "EOS", "ALDV", "ADOC", "ADP", "AELIS", "AKOM", "AF", "AI", "AIR", "AKW",
  "AAA", "CDA", "ALO", "LTA", "ALTA", "AREIT", "ATE", "AMUN", "ANTIN", "APAM",
  "ARAMI", "MT", "ARG", "AKE", "ARTE", "PRC", "ARTO", "ARVEN", "ASY", "ATEME",
  "ATLD", "ATO", "AUB", "AUGR", "AURE", "AVT", "CS", "AYV", "BAIN", "BUI",
  "BASS", "BLC", "BGO", "BEN", "BB", "BIG", "BIM", "BIOS", "BLEE", "BNP",
  "BOI", "BOL", "BON", "BSD", "EN", "BVI", "BUR", "CAT31", "CBDG", "CAP",
  "CARM", "CA", "CVX", "CO", "CBOT", "CYAD", "CFI", "CHSR", "CDI", "CLARI",
  "COFA", "COH", "ODET", "COTY", "COUR", "COV", "COVH", "CRAP", "CRAV",
  "CRBP2", "CIV", "CRLA", "CRLO", "CMO", "CNDF", "CCN", "CAF", "CRSU", "CRTO",
  "ACA", "CROS", "BN", "AM", "DSY", "DBV", "DEEZR", "DKUPL", "DBG", "DPAM",
  "EFG", "EDEN", "FGR", "EKI", "ELEC", "EEM", "ELIOR", "ELIS", "EMEIS",
  "ENGI", "EQS", "ERA", "EL", "EFI", "RF", "EAPI", "ERF", "ENX", "ETL", "EGR",
  "EXA", "EXE", "EXENS", "EXPL", "FDJU", "FCMC", "SACI", "ORIA", "FGA",
  "FOAF", "FINM", "FIPP", "FNAC", "LEBL", "INEA", "SPEL", "FORE", "FRVIA",
  "FDE", "FREY", "FSDV", "GAM", "GEA", "GFC", "GNFT", "SIGHT", "GET", "GLO",
  "GPE", "GRVO", "CEN", "GJAJ", "PARP", "SFPI", "GTT", "GBT", "GUI", "PIG",
  "HDF", "RMS", "HCO", "HDP", "ICAD", "IDL", "IDIP", "NK", "IMDA", "INF",
  "IPH", "ITP", "ITXT", "IVA", "IPN", "IPS", "JBOG", "JCQ", "DEC", "KOF",
  "KER", "LI", "OR", "LACR", "MMB", "LAT", "LPE", "LOUP", "LSS", "LR", "LIN",
  "FII", "LNA", "LBIRD", "MC", "MAAT", "POMRY", "MDM", "MALT", "MTU", "IAM",
  "MAU", "MBWS", "MEDCL", "MEMS", "MERY", "MRN", "MMT", "MHM", "ML", "FMONC",
  "MONT", "NACON", "NANO", "NRO", "NEX", "NXI", "NAE", "NR21", "NRG", "SBT",
  "ONWD", "OPM", "ORA", "OREGE", "OSE", "OVH", "PAR", "PARRO", "PAT", "RI",
  "PEUG", "VAC", "PLNW", "PLX", "POXEL", "PROAC", "PUB", "QDT", "GDS", "RCO",
  "RNO", "RXL", "RBT", "CBR", "CBE", "RBO", "RUI", "SK", "SAF", "SGO", "SABE",
  "SAMS", "SAN", "DIM", "SAVE", "CBSM", "SU", "SCR", "SCHP", "SGRO", "SLCO",
  "SELER", "SESG", "SRP", "SMCP", "SFCA", "GLE", "SW", "SOI", "LOCAL", "S30",
  "SOLB", "SOP", "SPIE", "DPT", "STF", "STLAP", "STMPA", "SWP", "SDG", "TBSO",
  "TE", "TEP", "TVRB", "TFI", "TFF", "HO", "THEP", "TKO", "TITC", "TTE", "EC",
  "TNG", "TRI", "UBI", "URW", "FPG", "FR", "VK", "VLA", "VANTI", "VIE",
  "VRLA", "VMX", "VETO", "VCT", "VIL", "DG", "VIRP", "VIRI", "VTR", "VIV",
  "VLTSA", "VU", "WAGA", "WAVE", "MF", "WLN", "XFAB", "YOUNW", "YOUNI", "CV",
  "AL2SI", "ALALO", "ALATI", "ALADO", "ALDUX", "ALDVI", "ALAVI", "ALAFY",
  "ALAGP", "ALAGR", "ALAIR", "ALORA", "ALAMA", "ALMIB", "ALAON", "ALAQU",
  "ALJXR", "ALCUR", "ALATA", "ALTAO", "ALAUD", "ALBKK", "ALDBL", "ALBLD",
  "ALTUV", "ALBPS", "ALBIO", "ALBLU", "ALBOA", "ALBOO", "ALBOU", "ALBPK",
  "ALCAF", "ALIBR", "ALCPB", "ALCRB", "ALCAT", "ALCIS", "ALCBI", "ALCGM",
  "ALCLS", "ALCWE", "ALCBX", "ALCLA", "ALCOF", "ALCOG", "ALCOI", "ALCJ",
  "CJBS", "ALDAT", "ALDLS", "ALDAR", "ALDBT", "ALDEL", "ALDLT", "ALDEV",
  "ALDMS", "ALDNX", "ALDOL", "ALDNE", "ALDRV", "BNBS", "DV31", "DVBS6",
  "ALAGO", "ALECO", "ALESA", "ALEAC", "ALEFA", "ALGID", "ALUAV", "ALEMV",
  "ALDUB", "ALNN6", "ALNRG", "ALETC", "ALENO", "ALESE", "ALEO2", "ALENT",
  "ALEUA", "ALERS", "ALECR", "ALERO", "ALECP", "ALEMS", "ALEUP", "ALEXA",
  "ALPHI", "ALGAE", "ALFUM", "ALFLE", "ALFLO", "ALFOR", "ALFPC", "ALFRE",
  "ALBI", "ALGEC", "ALGEN", "ALGEV", "ALGLD", "ALGRO", "ALGIL", "ALLDL",
  "ALOKW", "ALGTR", "ALIMO", "ALHAF", "ALHGO", "ALHRG", "ALHEX", "ALHF",
  "ALHYP", "ALHIT", "ALHGR", "ALHPI", "ALHOP", "ALHUN", "ALHRS", "ALI2S",
  "ALICA", "ALIEV", "ALIKO", "ALIMR", "ALIMP", "ALINN", "ALLUX", "ALINT",
  "ALINS", "ALINV", "ALISP", "ALITL", "ALKLN", "ALKAL", "ALKLK", "ALKEY",
  "ALKKO", "ALKLA", "ALKLH", "ALKOM", "ALVAP", "ALEMG", "ALLAN", "ALLGO",
  "ALLSF", "ALBON", "ALLPL", "ALLHB", "ALLEX", "ALHYF", "ALTAI", "ALLLN",
  "ALLOG", "ALHG", "ALUCI", "ALCPA", "ALMKS", "ALMAR", "ALMAS", "MASBS",
  "ALMKT", "ALMDT", "ALTHO", "ALMET", "ALMEX", "ALMGI", "ALMDG", "ALMLB",
  "ALMIN", "ALMCE", "ALMOU", "ALMRB", "ALMUN", "ALN4", "ALNMR", "ALNLF",
  "ALNEV", "ALNTG", "ALNMG", "ALNXT", "ALNFL", "ALCOX", "ALNOV", "ALNSC",
  "ALNSE", "ALBIZ", "ALODY", "ALODC", "ALOPM", "ALEXP", "ALORD", "ALPAS",
  "ALPAU", "ALPER", "ALPET", "ALPDX", "ALPAT", "PATBS", "ALPVL", "ALPJT",
  "ALPG", "ALPM", "ALPRE", "ALPRI", "ALPWG", "ALPRG", "ALPUL", "ALQGC",
  "ALQWA", "ALRFG", "ALRPD", "ALREB", "ALREE", "ALRIB", "ALRIS", "ALROC",
  "ALRGR", "ALSAF", "ALMER", "ALSEI", "ALSEM", "ALSEN", "ALFER", "ALBFR",
  "ALGIR", "ALIE", "ALSRS", "ALSMA", "ALTPC", "ALSEC", "ALSOG", "ALSPT",
  "ALSGD", "ALSPW", "ALSTI", "ALSAS", "ALSTW", "ALTHE", "ALTHX", "ALTME",
  "ALTD", "ALTOO", "ALTOU", "ALTRA", "ALTRI", "ALTXC", "ALU10", "ALUNI",
  "ALUNT", "ALUPG", "ALUVI", "ALVAL", "ALVIO", "ALVAZ", "ALVU", "ALVER",
  "ALVIA", "ALVIN", "ALVIR", "ALVGO", "ALVDM", "ALLIX", "ALWTR", "ALWEC",
  "ALWIN", "ALWF", "ALWIT", "ALXIL", "MLACT", "MLAGI", "MLAA", "MLAGP",
  "MLALV", "MLAAH", "MLAPX", "MLASO", "MLARD", "ARDO", "MLARE", "MLARI",
  "MLARO", "MLAEM", "MLAZL", "MLAAT", "MLBAR", "MLBBO", "MLBIM", "MLBSP",
  "MLONE", "MLBON", "MLCFM", "MLCFD", "MLCHE", "MLCMB", "MLCMG", "MLCLP",
  "MLMFI", "MLCNT", "MLLCB", "MLCOE", "MLCOR", "MLDAM", "MLDYN", "MLEAS",
  "MLEDR", "MLEAV", "MLERH", "MLESV", "MLCAN", "MLEXX", "MLEXP", "MLECE",
  "MLFDV", "MLFXO", "MLFIR", "MLFNP", "MLVIN", "MLFTI", "MLGAI", "MLGAL",
  "MLGNS", "MLGEQ", "MLGL", "MLNDG", "MLGRC", "MLHA2", "MLHAY", "MLHK",
  "MLHBB", "MLHCF", "MLHPE", "MLHBP", "MLHOT", "MLHIN", "MLHYD", "MLHYE",
  "MLINT", "MLIDS", "MLABC", "MLIML", "MLIME", "MLIPP", "MLIMP", "MLIFS",
  "MLIFC", "MLINM", "MLINA", "MLISP", "MLIRF", "MLVIE", "MLIPO", "MLITN",
  "MLKPS", "MLLOI", "MLCAC", "MLMGL", "MLCLI", "MLMAQ", "MLLAB", "MLMED",
  "MLMIV", "MLMIB", "MLNMA", "MLMTP", "MLMUT", "MLBIO", "MLNOV", "MLOCT",
  "MLODT", "MLONL", "MLORB", "MLORQ", "MLOTT", "MLPAC", "MLPRX", "MLPER",
  "MLPHW", "MLPHO", "MLPLC", "MLPRE", "MLPRI", "MLPTZ", "MLJDL", "MLROT",
  "MLSAG", "MLSJA", "MLSDN", "MLCMI", "MLSCI", "MLSEQ", "MLSML", "MLSRP",
  "MLSTR", "MLSPI", "MLVST", "MLAZR", "MLTRO", "MLALE", "MLUMG", "MLURC",
  "MLVRE", "MLVIC", "MLVRF", "MLWEA", "MLWRS", "MLWEY", "MLZAM"
],
AMS: [
  "AALB", "ABN", "AXS", "ACOMO", "ADYEN", "AED", "AGN", "AGIL", "AD", "AF",
  "AJAX", "AKZA", "ALFEN", "ALLFG", "AMUND", "ALX", "AMG", "APAM", "ARCAD",
  "MT", "ASM", "ASML", "ASRNL", "AVTX", "AZRN", "BAMNB", "BNJ", "BNJW",
  "BFIT", "BESI", "BEVER", "BACE", "BRNL", "CABKA", "DSC2S", "DSCW2", "DSCW3",
  "CMCOM", "CCEP", "COLT", "CRBN", "CSG", "CTAC", "CTPNV", "CVC", "DSFIR",
  "EAS2P", "EBUS", "ENVI", "ERC", "ECT", "ECMPA", "ENX", "EXO", "FAGR",
  "FAST", "FERGR", "FLOW", "FFARM", "FUR", "CABLE", "EARTH", "HAL", "HAVAS",
  "HWK", "HEIJM", "HEIA", "HEIO", "HOLCO", "HYDRA", "IMCD", "INGA", "KENDR",
  "KPN", "LKFT", "LVIDE", "MICC", "NEDSE", "MORE", "MTRK", "NAI", "NAITR",
  "NEDAP", "NRP", "NSE", "NN", "NSI", "NXFIL", "OCI", "ONWD", "PBH", "PHARM",
  "INPHI", "PHIA", "PORF", "PNL", "PPLAA", "PPLAB", "PPLA", "PRX", "QEV",
  "QEVT", "RAND", "REINA", "REN", "RET", "SGO", "SBMO", "SHELL", "SIFG",
  "LIGHT", "SLIGR", "SWICH", "TFG", "THEON", "TWEKA", "TOM2", "TRIO", "UMG",
  "UNA", "VLK", "VALUE", "PREVA", "VASTB", "VVY", "VTA", "VPK", "WDP", "WHA",
  "WKL"
],
EBR: [
  "ABI", "ABO", "ACCB", "ACKB", "AED", "AGS", "AGFB", "AD", "APAM", "ARGX",
  "ASCE", "ATEB", "AVTX", "AZE", "BANI", "BANQ", "BAR", "BEKB", "BELYS",
  "BIOS", "BTLS", "BPOST", "BNB", "BREB", "CAMB", "CPINV", "CYAD", "CENER",
  "CFEB", "COMB", "CMBT", "COLR", "CLEX", "DIE", "DECB", "DEME", "DIEG",
  "DISL", "ECONB", "EKOP", "ELI", "ENRGY", "ENGI", "ECMPA", "ENX", "EVS",
  "EXM", "FAGR", "FLOB", "FLUX", "FOU", "GBLB", "GIMB", "HOMI", "HYSG", "HYL",
  "IBAB", "IEP", "MCC", "IMMOU", "IMMO", "INCLU", "INGA", "JEN", "KBC",
  "KBCA", "KIN", "LKFT", "LOTB", "POMRY", "MTLS", "MELE", "MIKO", "MONT",
  "MOUR", "NEXTA", "NYR", "NYXH", "ONTEX", "ONWD", "OPTI", "OBEL", "OXUR",
  "PAY", "PROX", "QRF", "QFG", "RECT", "RET", "ROU", "SGO", "SEQUA", "SHUR",
  "SIP", "SOF", "SOLV", "SOLB", "SPA", "SYENS", "TESB", "TEXF", "TINC",
  "TITC", "TTE", "TUB", "UCB", "UMI", "VAN", "VASTB", "VGP", "VIO", "WEB",
  "WDP", "WEHB", "XIOR", "ZEN", "CAND", "COBH", "ALEMS", "MONNI", "SOFT",
  "ROCK", "ALWIN", "MLADE", "MLTV", "FLSP", "MLMAZ", "MLNEU", "NEWT", "REAL",
  "REI"
],
ELI: [
  "ALTR", "BCP", "SLBEN", "COR", "CTT", "EDP", "EDPR", "ESON", "ENXP",
  "FLEXD", "FCP", "GALP", "GLINT", "IBS", "IPR", "JMT", "MAR", "MCP", "MRL",
  "EGL", "NOS", "NBA", "PHR", "RAM", "RENE", "SEM", "SON", "SNC", "SCP",
  "TDSA", "NVG", "SCT", "ALSMB", "MLARR", "MLATR", "MLCIA", "CDU", "MLFMV",
  "MLGSH", "MLMAC", "MLMR", "MLORE", "MLOBT", "MLRZE", "MLRSR", "SCB", "SNG",
  "MLVDN"
],
  XETR: ["SAP", "SIE", "ALV", "DTE", "BAS", "VOW3", "BMW", "MBG", "DB1", "BAYN", "MUV2", "DPW", "IFX", "RWE", "EOAN"],

OMXC: [
  "MAERSK-A", "MAERSK-B", "AAB", "AGAT", "AGF-B", "ALSYDB", "ALK-B", "ALMB",
  "AMBU-B", "ATLA-DKK", "BO", "BAVA", "BETCO-DKK", "BIOMAR", "BIOPOR",
  "BOOZT-DKK", "KLEE-B", "AOJ-B", "BIF", "CARL-A", "CARL-B", "CBRAIN",
  "CEMAT", "CHEMM", "COLO-B", "COLUM", "CPHCAP-PREF32", "CPHCAP-ST", "DNORD",
  "DAB", "DANSKE", "DANT", "DEMANT", "DFDS", "DJUR", "DSV", "EMBLA", "ESG",
  "FED", "FFARMS", "FLS", "FLUG-B", "FYNBK", "FOBANK", "GABR", "GMAB",
  "GERHSP", "GJ", "GN", "GREENM", "GRLA", "GUBRA", "GYLD-A", "GYLD-B", "HH",
  "HLUN-A", "HLUN-B", "HARB-B", "HUSCO", "HVID", "IG", "3NOV25", "ISS",
  "JDAN", "JYSK", "KRE", "KBHL", "LOLB", "LUXOR-B", "LASP", "MATAS", "MTHH",
  "MNBA", "NETC", "NEWCAP", "NKT", "NNIT", "NDA-DK", "NORTHM", "NOVO-B",
  "NSIS-B", "NTG", "PNDORA", "PFINV", "PARKST-A", "PARKEN", "PAAL-B", "PEG",
  "PRIMOF", "RIAS-B", "RILBA", "RBLN-B", "ROCK-A", "ROCK-B", "ROV", "RBREW",
  "RTX", "SAMPO-DKK", "SIG", "STG", "SCHO", "SJF", "SKJE", "SOLAR-B", "SPG",
  "STRINV", "STRAP", "TCM", "TIV", "TRMD-A", "TRIFOR", "TRYG", "UIE", "VWS",
  "ZEAL", "ORSTED", "OKEAC", "AGILC", "ALEFRM", "BACTIQ", "BARDJU", "DADC",
  "DATA", "DONKEY", "EGNETY", "ERRIA", "FASTPC", "FOM", "HOVE", "IMPERO",
  "KONSOL", "MDUNDO", "MONSO", "MOVINN", "NEXCOM", "QINTER", "SMSMED",
  "STENO", "SWISS", "TGAMES", "UNLGRP", "VIRO", "WMA", "WIRTEK"
],
OMXSTO: [
  "AAK", "ABB", "ACAD", "ACAST", "ACRI-A", "ACRI-B", "ATIC", "ACTI", "ALIF-B",
  "ANOD-B", "ADDT-B", "AFRY", "ALFA", "ALIG", "ALLEI", "ATORX", "ALLIGO-B",
  "ALTRA", "ALVO-SDB", "AMBEA", "ANNE-B", "APOTEA", "AQ", "ARP", "ARION-SDB",
  "ARJO-B", "ARPL", "ACE", "ASKER", "ASMDEE-B", "ASSA-B", "AZN", "ATCO-A",
  "ATCO-B", "ATRLJ-B", "ATT", "ALIV-SDB", "AZA", "AVARDA", "AXFO", "B3",
  "BACTI-B", "BALCO", "BEGR", "BEIA-B", "BEIJ-B", "BERG-B", "BERNER-B",
  "BESQAB", "BESQAB-PREF-B", "BETS-B", "BETCO", "BHG", "BICO", "BILI-A",
  "BILL", "BIOA-B", "BIOG-B", "BINV", "BORG", "BOL", "BONAV-A", "BONAV-B",
  "BONEX", "BONG", "BOOZT", "BOUL", "BRAV", "BRIN-B", "BTS-B", "BUFAB",
  "BULTEN", "BURE", "BMAX", "AJA-B", "CRAD-B", "CAMX", "CANTA", "CARA",
  "CAST", "CAT-A", "CAT-B", "CATE", "CTM", "CCC", "CEVI", "CIBUS", "CINPHA",
  "CLAS-B", "CLA-B", "CNCJO-B", "COOR", "CORE-A", "CORE-B", "CORE-D",
  "CORE-PREF", "CRED-A", "CTEK", "CTT", "CYNCA", "DEDI", "DIOS", "DOM",
  "DUNI", "DURC-B", "DUST", "DYVOX", "EAST", "EGTX", "ELAN-B", "ELUX-A",
  "ELUX-B", "EPRO-B", "EKTA-B", "ELLOS", "ELON", "ELTEL", "EMBRAC-B", "EG7",
  "ENEA", "ENGCON-B", "ENRO", "ENITY", "EOLU-B", "EPEN", "EPI-A", "EPI-B",
  "EPIS-B", "EQL", "EQT", "ERIC-A", "ERIC-B", "ESSITY-A", "ESSITY-B", "EVO",
  "EWRK", "FABG", "FAG", "FG", "BALD-B", "FASTAT", "EMIL-PREF", "EMIL-B",
  "FPAR-A", "FPAR-D", "FOI-B", "FNM", "FLAT-B", "FLERIE", "FMM-B", "FNOVA-B",
  "G5EN", "GARO", "GPG", "G2M", "GETI-B", "GREEN", "VISC", "GRNG", "HACK",
  "HAKI-A", "HAKI-B", "HNSA", "HANZA", "HAV-B", "HEBA-B", "HEM", "HM-B",
  "HEXA-B", "HTRO", "HPOL-B", "HMS", "HOFI", "HOLM-A", "HOLM-B", "HUFV-A",
  "HUM", "HUMBLE", "HUSQ-A", "HUSQ-B", "IS", "IMMNOV", "INDU-A", "INDU-C",
  "INDT", "IBT-B", "INFREA", "INISS-B", "INQ", "INSTAL", "INTEA-B", "INTEA-D",
  "IPCO", "INTRUM", "INVE-A", "INVE-B", "IVSO", "INWI", "IRLAB-A", "ISOFOL",
  "ITAB", "JM", "JOMA", "K2A-B", "K2A-PREF", "KFAST-B", "KABE-B", "KARNEL-B",
  "KAR", "KDV-B", "KEOC", "KINV-A", "KINV-B", "KNOW", "LAGR-B", "LAMM-B",
  "LATO-B", "LIFCO-B", "LIME", "LINC", "LIAB", "LMGAB", "LOGI-B", "LOOMIS",
  "LUND-B", "LUG", "LUMI", "MEAB-B", "MANG", "MCAP", "MCOV-B", "MVIR", "MEKO",
  "IMMU", "MER", "MSAB-B", "MSON-A", "MSON-B", "MILDEF", "MIPS", "MOB",
  "MTG-A", "MTG-B", "MOMENT", "MMGR-B", "MORROW", "MTRS", "MYCR", "SAFETY-B",
  "NICA", "NAXS", "NCAB", "NCC-A", "NCC-B", "NMAN", "NELLY", "NEOBO",
  "NETI-B", "NETEL", "NEWA-B", "NIBE-B", "NIVI-B", "NOBA", "NOBI", "NOLA-B",
  "NDA-SE", "NORB-B", "SAVE", "NORION", "NOTE", "NTEK-B", "NP3", "NP3-PREF",
  "NYOR", "OCTV-SDB", "OEM-B", "ONCO", "ORX", "ORRON", "OVZON", "PNDX-B",
  "PDX", "PEAB-B", "PIERCE", "PION-B", "PLAZ-B", "PCELL", "PUBLI", "PREC",
  "PREV-B", "PRIC-B", "PRISMA", "PACT", "PROF-B", "PRFO", "QLINEA", "QLIRO",
  "RAIL", "RATO-A", "RATO-B", "RAY-B", "REJL-B", "RROS", "RUSTA", "RVRC",
  "ROKO-B", "SAAB-B", "SAGA-A", "SAGA-B", "SAGA-D", "SALIX", "SBB-B", "SBB-D",
  "SAMPO-SEK", "SAND", "SANION", "SCA-A", "SCA-B", "SCST", "SHOT", "SDIP-B",
  "SEAF", "SEB-A", "SEB-C", "SECT-B", "SECU-B", "SEDANA", "SGG", "SEZI",
  "SILEX", "SINCH", "SINT", "SIVE", "SKA-B", "SKF-A", "SKF-B", "SKIS-B",
  "SLEEP", "SMCRT", "SOF-B", "SFAB", "SSAB-A", "SSAB-B", "STAR-A", "STAR-B",
  "STEF-B", "SFAST", "SF", "NTECH", "STWK", "STE-A", "STE-R", "STOR-B",
  "STORY-B", "SVIK", "SHB-A", "SHB-B", "SVEAF-B", "SVED-B", "SVOL-A",
  "SVOL-B", "SWEC-A", "SWEC-B", "SWED-A", "SLP-B", "SOBI", "SYNACT", "SYNSAM",
  "SYSR", "TEL2-A", "TEL2-B", "TELIA", "THULE", "TIETOS", "TOBII", "TRAC-B",
  "TRANS", "8TRA", "TREL-B", "TRIAN-B", "TROAX", "TRUE-B", "TANGEN-B",
  "VBG-B", "VEFAB", "VSURE", "VPLAY-A", "VPLAY-B", "VICO", "VIMIAN", "VIT-B",
  "VITR", "VIVE", "VNV", "VOLO", "VOLO-PREF", "VOLV-A", "VOLV-B", "VOLCAR-B",
  "WTW-A", "WALL-B", "WIHL", "WISE", "WBGR-B", "XANO-B", "XBRANE", "XSPRAY",
  "XVIVO", "YUBICO", "ORES", "4C", "AAC", "ABSO", "ACARIX", "ACCON", "PADEL",
  "ACOU", "ACROUD", "ACUVI", "ADTR", "ADVE", "AEC", "AGES-B", "AGTIRA-B",
  "AIRA", "AINO", "ALCA", "ALM", "ALM-PREF", "ALPCOT-B", "ALZCUR", "ALZ",
  "ANNX", "ARCOMA", "ARCTIC", "ARFA", "ARCT", "ARENIT-SDB", "AGROUP", "ATIN",
  "AVEN", "AVT-B", "AXIC-A", "AXOLOT", "AXVIK", "BAHN-B", "BUSER", "BAWAT",
  "BEAMMW-B", "BIM", "BINERO", "BIOEX", "BIOVIC-B", "BLINC-B", "BOHO",
  "BOHO-PREF", "BOKUS", "BOMILL", "BONAS", "BOTX", "BRAIN", "BRIGHT", "BRILL",
  "BMC", "BYGGP", "CAG", "CALVIK", "CANDLE-B", "CARE", "CASE", "CDON",
  "CEDER", "CI", "CRNO-B", "CHARGE", "CHECK", "CHEF", "CIRCHE", "CLAV",
  "CLEMO", "CLEM", "CLIME-B", "CLS-B", "CDMIL", "COFFEE-B", "COLLAX", "CX",
  "COMPDM", "CLBIO", "CFISH", "DSNO", "DEVP-B", "DVYSR", "DMYD-B", "DICOT",
  "DPHA", "DIST", "DMXSE-SDB", "DIVIO-B", "DLAB", "DONE", "DORMY", "DOXA",
  "DRIL", "ALBERT", "EFFH", "ELIC", "EMB", "EMBELL", "ENERS", "ERMA", "ENVAR",
  "ENZY", "ESGR-B", "EXPRS2", "EXS", "FERRO", "FIRE", "FIRST-B", "FLEXM",
  "FLEXQ", "FLOWS", "FLUI", "FLUO", "FRACTL", "FRAG", "FRAM-B", "FREEM",
  "FREJA", "FSPORT", "GABA", "GCOR", "GAPW-B", "GPX", "GENI", "GENO",
  "GIG-SDB", "GIGA", "GSKR-SDB", "GOMX", "GBK", "GOTL-A", "GOTL-B", "GRANGX",
  "GREAT", "GGEO", "GULD", "HAYPP", "HEGR", "HEIM-PREF", "HERNO-B", "HEXI",
  "HIGHCO-B", "HILB-B", "ITECH", "ICO", "IDLDX", "IDUN-B", "IMPC",
  "IMP-A-SDB", "INCOAX", "INIT", "INTEG-B", "IVACC", "IRIS", "IZAFE-B", "JLT",
  "K33", "KAKEL", "KAPIAB", "KAMBI", "KBC", "KEBNI-B", "KENH", "BRAVE",
  "KJELL", "KLAR", "KLIMAT", "LEA", "LEMSE", "LITI", "LOYAL", "LUC", "LUMEN",
  "LXB", "LYGRD", "LYKO-A", "LARK", "MOBA", "MAGI", "MAGLE", "MANTEX",
  "MAVEN", "MAXENT-B", "MEDS", "MNTC", "META", "MIDS", "MINEST", "MODEL",
  "MODTX", "MTI", "NANEXA", "NANOC-B", "NANOFS", "NAVIGO-STAM", "NAVIGO-PREF",
  "NEEMS-B", "NEOLA", "NEO-B", "NEPA", "BBROOM", "NNH", "NEWBRY", "NEXAM",
  "NXTCL", "NICO", "BOAT", "NITRO", "NRDAMP", "NFGAB", "NIO", "LEVEL",
  "NOTEK", "NREST", "NOSA", "NYAB", "OBSE", "OGUN-B", "ONCOZ", "ONEF", "OBAB",
  "OODA", "OPTER", "OPTI", "ORGC", "ORTIN", "ORTI-A", "ORTI-B", "ORT-B",
  "OSSD", "OXE", "PAX", "PERP-B", "PTRK", "PILA", "POLYG", "PRCO-B", "PCOM-B",
  "SNX", "PJ", "PRO", "PROGEN", "QBEN", "QBIM", "QIIWI", "QAIR", "QLIFE",
  "QCORE", "QSYS", "RAKE", "RPLAN", "REALFI", "RUG", "S2M", "SFL", "SFTR",
  "SALT-B", "YIELD", "SAXG", "SBOK-B", "SDOS", "SES", "HEART", "SCIB", "STW",
  "SENZA", "SERT", "SNM-SDB", "SIBEK", "SIVI", "SIMRIS-B", "SKOLON", "SKMO",
  "SEYE", "SOLNA", "SOLT", "SONE", "SPACEN-B", "SPAGO", "SPEC", "SPEONE",
  "SPRINT", "STIL", "STUDBO", "SUBGEN", "SUMMAS", "SUS", "AERO", "SVEVIK",
  "BUY", "SECARE", "SODER", "TAGM-B", "TALK", "TELLUS", "TSEC", "TENEO",
  "TEQ", "TERNOR", "TINGS-A", "TINGS-B", "TINGS-PREF", "TITA-B", "TOURN",
  "TRAIN-B", "TRIBO-B", "UNIBAP", "UTG", "UPSALE", "USWE", "VERT-B", "VER",
  "VETT", "VSSAB-B", "VIMAB", "VO2", "VUXEN", "VH", "W5", "WAYS", "WRV",
  "WPAY", "WPTG-B", "WSG", "WYLD", "XINT", "XMR", "XPC", "ZZ-B"
],
};

const STOCK_METADATA = {
  MSFT: { fullName: "Microsoft" },
  AAPL: { fullName: "Apple" },
  NVDA: { fullName: "NVIDIA" },
  AMZN: { fullName: "Amazon" },
  GOOGL: { fullName: "Alphabet" },
  CVX: { fullName: "Chevron Corp" },
  XOM: { fullName: "Exxon Mobil" },
  PG: { fullName: "Procter & Gamble" },
  UNH: { fullName: "UnitedHealth Group" },
  JPM: { fullName: "JPMorgan Chase" },
  V: { fullName: "Visa" },
  HD: { fullName: "Home Depot" },
  KO: { fullName: "Coca-Cola" },
  IBM: { fullName: "IBM" },
  DIS: { fullName: "Walt Disney" },
  "600036": { fullName: "China Merchants Bank" },
  "601398": { fullName: "Industrial and Commercial Bank of China" },
  "600519": { fullName: "Kweichow Moutai" },
  ASML: { fullName: "ASML Holding NV" },
  TTE: { fullName: "TotalEnergies SE" },
  OR: { fullName: "L'Oréal SA" },
  NOD: { fullName: "Nordic Semiconductor" },
  EQNR: { fullName: "Equinor" },
  DNB: { fullName: "DNB Bank" },
  NHY: { fullName: "Norsk Hydro" },
  MOWI: { fullName: "Mowi ASA" },
  TOM: { fullName: "Tomra Systems" },
  VAR: { fullName: "Vår Energi" },
  FRO: { fullName: "Frontline" },
  "INVE-B": { fullName: "Investor AB" },
  "VOLV-B": { fullName: "Volvo AB" },
  ZENA: { fullName: "Zenith Energy" }
};

const PATTERNS = {
  INSIDER: ["insider", "form 4", "innsiderkjøp", "bought", "aksjonær", "insiderkauf", "compra insider"],
  EARNINGS: ["earnings", "profit", "eps", "revenue", "resultat", "driftsresultat", "omsetning", "kvartal", "q1", "q2", "q3", "q4", "ergebnis", "gewinn"],
  CONTRACTS: ["contract", "agreement", "order", "partnership", "kontrakt", "auftrag"],
  POSITIVE_GENERAL: ["bullish", "soared", "jumped", "upgraded", "outperform", "record", "gains", "oppgang", "stiger", "buy"],
  // Headline sentiment for the Momentum Scan score (matched as whole words)
  SENTIMENT_POSITIVE: ["bullish", "soar", "soars", "soared", "surge", "surges", "surged", "jump", "jumps", "jumped", "rally", "rallies",
    "upgrade", "upgrades", "upgraded", "outperform", "record", "beat", "beats", "raises", "raised", "boost", "boosts", "approval",
    "approved", "wins", "won", "strong", "stronger", "growth", "higher", "climbs", "rises", "rose", "buyback",
    "oppgang", "stiger", "steg", "oppgradert", "rekord", "kjøpsanbefaling", "steigt", "hausse", "sube", "aumenta"],
  SENTIMENT_NEGATIVE: ["bearish", "plunge", "plunges", "plunged", "tumble", "tumbles", "tumbled", "slump", "slumps", "sink", "sinks", "sank",
    "fall", "falls", "fell", "drop", "drops", "dropped", "downgrade", "downgrades", "downgraded", "underperform", "miss", "misses",
    "missed", "cut", "cuts", "lawsuit", "sued", "probe", "investigation", "fraud", "recall", "bankruptcy", "default", "layoffs",
    "warns", "warning", "weak", "weaker", "loss", "losses", "selloff", "sell-off", "delisting", "dilution", "offering", "halted",
    "faller", "falt", "stuper", "nedgradert", "fällt", "baisse", "chute", "cae", "crollo"]
};

async function updateActiveStockPrice() {
  const currentList = getCurrentStocks();
  let rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
  if (rawTicker.includes(":")) rawTicker = rawTicker.split(":")[1];

  const priceSpan = document.getElementById("header-live-price");
  const badgeEl = document.getElementById("chart-title-badge");
  if (!priceSpan) return;

  // Only show the loading text if the header is empty, preventing blinks on auto-refresh
  if (priceSpan.textContent === "..." || priceSpan.textContent.includes("Unavailable")) {
    priceSpan.textContent = "Loading live data...";
    priceSpan.style.color = "#888";
  }

  const data = await fetchStockPriceData(rawTicker);

  // Use != null to catch both null and undefined safely
  if (data && data.price != null) {
    // Force conversion to numbers, falling back to 0 if the proxy returns null
    const priceNum = Number(data.price) || 0;
    const changeNum = Number(data.change) || 0;
    const pctNum = Number(data.pct) || 0;

    const sign = changeNum >= 0 ? "+" : "";
    const color = changeNum >= 0 ? "#22ab94" : "#f7525f";

     // Create a red "● LIVE" indicator if the data came from the local proxy
    const liveTag = data.isLive ? `<span style="color: #f7525f; font-size: 0.75em; margin-left: 8px; font-weight: 600;">● LIVE</span>` : "";

    // Safely apply toFixed to the guaranteed numbers and append the liveTag
    priceSpan.innerHTML = `${priceNum.toFixed(2)} <span style="color: ${color}; margin-left: 8px;">${sign}${changeNum.toFixed(2)} (${sign}${pctNum.toFixed(2)}%)</span>${liveTag}`;
    priceSpan.style.color = "#E0E3EB"; // Keep base price text color neutral
    priceSpan.title = data.isLive ? "Price from IBKR" : (state.apiProvider === "ibkr" && window.ibkrWhy ? "Not live from IBKR: " + window.ibkrWhy : "");

    if (badgeEl) badgeEl.style.color = color;

   // Update live candle in-place WITHOUT triggering renderTradingViewChart
    if (activeCandleSeries && activeLastCandle && state.chartViewMode !== "season") {
      const sane = activeLastCandle.close > 0 && Math.abs(priceNum - activeLastCandle.close) / activeLastCandle.close < 0.5; // ignore wild prices from a mismatched symbol
      if (sane && activeLastCandle.close !== priceNum) {
        activeLastCandle.high = Math.max(activeLastCandle.high, priceNum);
        activeLastCandle.low = Math.min(activeLastCandle.low, priceNum);
        activeLastCandle.close = priceNum;
        activeCandleSeries.update(activeLastCandle);
      }
    }
  } else if (typeof activeLastCandle !== 'undefined' && activeLastCandle && activeLastCandle.close) {
    // FALLBACK: If APIs fail (like Techstep), pull the last known price directly from the chart
    const priceNum = Number(activeLastCandle.close);
    priceSpan.innerHTML = `${priceNum.toFixed(2)} <span style="color: #888; margin-left: 8px;">(Chart Price)</span>`;
    priceSpan.style.color = "#E0E3EB";
    if (badgeEl) badgeEl.style.color = "#888";
  } else {
    // Total failure fallback
    priceSpan.textContent = "Unavailable / Check Plan";
    priceSpan.style.color = "#f7525f";
  }
}

const TICKERPULSE_I18N = {
  en: {
    autoRefreshLabel: "Auto-refresh:",
    exchangeLabel: "Market / Exchange:",
    stockTipHeader: "📈 Momentum Scan",
    refreshBtnTitle: "Manual Refresh",
    addApiBtn: "+ Add API Endpoint",
    editTickerTitle: "Edit Ticker Symbol",
    editPromptLabel: "Enter Ticker (e.g. MSFT, EQNR):",
    earningsTitle: "Earnings & Estimates",
    earningsDesc: "Overview of estimates, quarterly figures, and financial analysis.",
    earningsLink: "View analysis on Yahoo Finance ↗",
    insidersTitle: "Insider Trades",
    insidersDesc: "Overview of primary insider buys and sells.",
    insidersLink: "View details on Yahoo Finance ↗",
    holdersTitle: "Institutional Holdings",
    holdersDesc: "Overview of institutional owners and top shareholders.",
    holdersLink: "View ownership on Yahoo Finance ↗",
    stockTipDesc: "Strong momentum for {ticker} ({score}/10).",
    noTipAvailable: "Scanning market...",
    tipDisclaimer: "Automated scan of 6-month trend, insider buying, top holders, quarterly results, dividend and news. Not investment advice.",
    tipReasons: { trend: "6M {v}", today: "Today {v}", insider: "Insiders buying", famous: "Held by {v}", quarter: "Strong quarter", dividend: "Dividend {v}", news: "Positive news" },
    smallCapsToggle: { off: "Small caps: OFF - only companies over $300M with steady trends. Click to include small companies (higher risk).", on: "Small caps: ON - small, high-risk companies included. Click to turn off." },
    noNews: "No recent news articles found for this symbol.",
    tipsMenuBtn: "💡 Tips ▾",
    watchVideo: "🎥 Watch Video Tutorial ↗",
    closeModal: "Close",
    tipsData: [
      {
        title: "📈 Momentum Scan: what the icons mean",
        desc: "The Momentum Scan checks every stock in the selected market and shows the best match, scored 1-10.\n\n📈 6-month trend: +20-100% = 2 pts, +10-20% or up to +150% = 1 pt\n⚡ Today's move of +3% or more: 1 pt\n👤 Insiders buying in the last 6 months: 2 pts (US only)\n⭐ Famous investor among the top 10 holders: 2 pts (US only)\n📊 Strong last quarter (profit, revenue, earnings above forecast): up to 2 pts\n💰 Dividend yield of 3-12%: 1 pt\n📰 Positive news headlines: up to 2 pts (negative news subtracts)\n\nOnly stocks above their 50-day average are included.\n\nS button: off = only companies over $300M with steady trends. On = small, higher-risk companies included.\n\nHover over the score to see why the current stock was picked.\n\nAutomated scan, not investment advice."
      },
      {
        title: "Show High/Low values",
        desc: "1. Click the gear icon (⚙) in the bottom right of the chart.\n2. Go to 'Labels'.\n3. Check 'High and low price labels'.\n4. To show lines, go to 'Lines'.\n5. Check 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Show/Hide Overnight Price",
        desc: "1. Click the gear icon (⚙️) in the bottom right of the chart.\n2. Hover over 'Labels'.\n3. Click 'Pre/post/night market price label' to toggle it on or off.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Hide/Open chart",
        desc: "Use the eye icon at the top to hide/show the chart.\n\nThe square icon next to it fully opens the chart fullscreen on TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoom and reset chart",
        desc: "Use the plus/minus icons at the top to adjust the chart height within the window.\n\nClick the circle icon to reset it to the default view.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Switch between Advanced & Standard chart",
        desc: "Click the toggle button (showing 'ADV' or 'STD') located at the top-left of the chart controls to seamlessly switch between TradingView's Advanced chart and the Standard view mode.",
        video: "https://youtube.com/shorts/YOUR_VIEW_MODE_VIDEO_ID"
      },
      {
        title: "Update news feed",
        desc: "To manually fetch the latest articles, click the refresh button (spinning arrows) next to the Momentum Scan, or switch to another ticker to trigger a reload.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Manage & arrange tickers",
        desc: "Add / Edit: Click the '+' to add a new ticker, or the pencil icon (✏️) to edit an existing one.\n\nArrange: Click and drag any ticker button left or right to change its position in the list.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Change language",
        desc: "Use the dropdown menu at the top right of the extension to select your preferred language.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Toggle Dark/Light Mode",
        desc: "Click the sun/moon icon (☀/🌙) next to the language selector to switch between dark and light themes.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  no: {
    autoRefreshLabel: "Auto-oppdatering:",
    exchangeLabel: "Markedsplass / Børs:",
    stockTipHeader: "📈 Momentum-skann",
    refreshBtnTitle: "Manuell Oppdatering",
    addApiBtn: "+ Legg til API-endepunkt",
    editTickerTitle: "Rediger Ticker",
    editPromptLabel: "Skriv inn Ticker (f.eks. MSFT, EQNR):",
    earningsTitle: "Resultat & Estimater",
    earningsDesc: "Oversikt over estimater, kvartalstall og finansiell analyse.",
    earningsLink: "Se analyse på Yahoo Finance ↗",
    insidersTitle: "Innsiderhandel",
    insidersDesc: "Oversikt over primærinnsideres kjøp og salg.",
    insidersLink: "Se detaljer på Yahoo Finance ↗",
    holdersTitle: "Institusjonelle Eiere",
    holdersDesc: "Oversikt over institusjonelle eiere og aksjonærer.",
    holdersLink: "Se eierskap på Yahoo Finance ↗",
    stockTipDesc: "Sterkt moment for {ticker} ({score}/10).",
    noTipAvailable: "Skanner markedet...",
    tipDisclaimer: "Automatisk skann av 6-måneders trend, innsidekjøp, største eiere, kvartalsresultat, utbytte og nyheter. Ikke investeringsråd.",
    tipReasons: { trend: "6M {v}", today: "I dag {v}", insider: "Innsidere kjøper", famous: "Eies av {v}", quarter: "Sterkt kvartal", dividend: "Utbytte {v}", news: "Positive nyheter" },
    smallCapsToggle: { off: "Småselskaper: AV - kun selskaper over 300 mill. USD med jevn trend. Klikk for å ta med småselskaper (høyere risiko).", on: "Småselskaper: PÅ - små selskaper med høy risiko er med. Klikk for å slå av." },
    noNews: "Ingen nyere nyhetsartikler funnet for denne aksjen.",
    tipsMenuBtn: "💡 Tips ▾",
    watchVideo: "🎥 Se Videoopplæring ↗",
    closeModal: "Lukk",
    tipsData: [
      {
        title: "📈 Momentum-skann: hva ikonene betyr",
        desc: "Momentum-skann sjekker alle aksjer i valgt marked og viser beste treff, med poeng 1-10.\n\n📈 6-måneders trend: +20-100 % = 2 p, +10-20 % eller opptil +150 % = 1 p\n⚡ Dagens oppgang på +3 % eller mer: 1 p\n👤 Innsidere har kjøpt siste 6 måneder: 2 p (kun USA)\n⭐ Kjent investor blant de 10 største eierne: 2 p (kun USA)\n📊 Sterkt siste kvartal (resultat, omsetning, over forventning): opptil 2 p\n💰 Utbytte på 3-12 %: 1 p\n📰 Positive nyhetsoverskrifter: opptil 2 p (negative nyheter trekker ned)\n\nKun aksjer over 50-dagers snitt er med.\n\nS-knappen: av = kun selskaper over 300 mill. USD med jevn trend. På = små selskaper med høyere risiko er med.\n\nHold musen over poengsummen for å se hvorfor aksjen ble valgt.\n\nAutomatisk skann, ikke investeringsråd."
      },
      {
        title: "Vis Høy/Lav priser",
        desc: "1. Klikk på tannhjulet (⚙️) nederst til høyre i grafen.\n2. Velg 'Labels' (Etiketter).\n3. Kryss av for 'High and low price labels'.\n4. Gå til 'Lines' for å vise linjer.\n5. Kryss av for 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Vis/skjul 'Overnight' pris",
        desc: "1. Klikk på tannhjulet (⚙️) nederst til høyre i grafen.\n2. Gå til 'Labels' (Etiketter).\n3. Trykk på 'Pre/post/night market price label' for å slå den av eller på.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Skjul/åpne graf",
        desc: "Bruk øye-ikonet (øverst) for å skjule/vise grafen.\n\nFirkant-ikonet ved siden av åpner grafen i fullskjerm direkte på TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoom og nullstill",
        desc: "Bruk pluss/minus-ikonene øverst for å justere høyden på grafen i vinduet.\n\nTrykk på sirkel-ikonet for å nullstille til standard størrelse.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Bytt mellom Avansert og Standard graf",
        desc: "Klikk på veksleknappen (som viser 'ADV' eller 'STD') øverst til venstre i grafkontrollene for å veksle sømløst mellom TradingViews avanserte graf og standardvisningen.",
        video: "https://youtube.com/shorts/YOUR_VIEW_MODE_VIDEO_ID"
      },
      {
        title: "Oppdater nyheter",
        desc: "For å hente de nyeste artiklene manuelt, klikk på oppdateringsknappen (roterende piler) ved siden av Momentum-skann, eller bytt til en annen aksje for å laste inn på nytt.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Legg til og sorter aksjer",
        desc: "Legg til / Endre: Trykk på '+' for å legge til en ny aksje, eller på blyant-ikonet (✏) for å endre en eksisterende.\n\nSortere: Klikk og dra en aksjeknapp til venstre eller høyre for å endre rekkefølgen.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Endre språk",
        desc: "Bruk nedtrekksmenyen øverst til høyre i utvidelsen for å velge ditt foretrukne språk.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Bytt mørk/lys modus",
        desc: "Klikk på sol/måne-ikonet (☀️/🌙) ved siden av språkvelgeren for å bytte mellom lyst og mørkt tema.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  de: {
    autoRefreshLabel: "Auto-Aktualisierung:",
    exchangeLabel: "Markt / Börse:",
    stockTipHeader: "📈 Momentum-Scan",
    refreshBtnTitle: "Manuell aktualisieren",
    addApiBtn: "+ API-Endpunkt hinzufügen",
    editTickerTitle: "Tiersymbol bearbeiten",
    editPromptLabel: "Ticker eingeben (z.B. SAP, SIE):",
    earningsTitle: "Ergebnisse & Schätzungen",
    earningsDesc: "Übersicht über Schätzungen, Quartalszahlen und Finanzanalysen.",
    earningsLink: "Analyse auf Yahoo Finance ansehen ↗",
    insidersTitle: "Insidergeschäfte",
    insidersDesc: "Übersicht über Käufe und Verkäufe von Insidern.",
    insidersLink: "Details auf Yahoo Finance ansehen ↗",
    holdersTitle: "Institutionelle Anteile",
    holdersDesc: "Übersicht über institutionelle Eigentümer und Großaktionäre.",
    holdersLink: "Eigentum auf Yahoo Finance ansehen ↗",
    stockTipDesc: "Starkes Momentum für {ticker} ({score}/10).",
    noTipAvailable: "Markt wird gescannt...",
    tipDisclaimer: "Automatischer Scan von 6-Monats-Trend, Insiderkäufen, Großaktionären, Quartalszahlen, Dividende und News. Keine Anlageberatung.",
    tipReasons: { trend: "6M {v}", today: "Heute {v}", insider: "Insiderkäufe", famous: "Gehalten von {v}", quarter: "Starkes Quartal", dividend: "Dividende {v}", news: "Positive News" },
    smallCapsToggle: { off: "Nebenwerte: AUS - nur Unternehmen über 300 Mio. USD mit stetigem Trend. Klicken, um Nebenwerte einzubeziehen (höheres Risiko).", on: "Nebenwerte: AN - kleine Unternehmen mit hohem Risiko enthalten. Zum Ausschalten klicken." },
    noNews: "Keine aktuellen Nachrichtenartikel für dieses Symbol gefunden.",
    tipsMenuBtn: "💡 Tipps ▾",
    watchVideo: "🎥 Video-Anleitung ansehen ↗",
    closeModal: "Schließen",
    tipsData: [
      {
        title: "📈 Momentum-Scan: Bedeutung der Symbole",
        desc: "Der Momentum-Scan prüft alle Aktien des gewählten Marktes und zeigt den besten Treffer mit 1-10 Punkten.\n\n📈 6-Monats-Trend: +20-100 % = 2 P., +10-20 % oder bis +150 % = 1 P.\n⚡ Tagesplus von +3 % oder mehr: 1 P.\n👤 Insiderkäufe in den letzten 6 Monaten: 2 P. (nur USA)\n⭐ Bekannter Investor unter den 10 größten Aktionären: 2 P. (nur USA)\n📊 Starkes letztes Quartal (Gewinn, Umsatz, über Prognose): bis 2 P.\n💰 Dividendenrendite 3-12 %: 1 P.\n📰 Positive Schlagzeilen: bis 2 P. (negative News ziehen ab)\n\nNur Aktien über ihrem 50-Tage-Durchschnitt werden berücksichtigt.\n\nS-Taste: aus = nur Unternehmen über 300 Mio. USD mit stetigem Trend. An = kleine Unternehmen mit höherem Risiko enthalten.\n\nMit der Maus über die Punktzahl fahren, um die Gründe für die aktuelle Aktie zu sehen.\n\nAutomatischer Scan, keine Anlageberatung."
      },
      {
        title: "Hoch/Tief-Werte anzeigen",
        desc: "1. Klicken Sie auf das Zahnrad (⚙️) unten rechts im Chart.\n2. Gehen Sie zu 'Labels'.\n3. Aktivieren Sie 'High and low price labels'.\n4. Um Linien anzuzeigen, gehen Sie zu 'Lines'.\n5. Aktivieren Sie 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Overnight-Preis anzeigen/ausblenden",
        desc: "1. Klicken Sie auf das Zahnrad (⚙️) unten rechts im Chart.\n2. Fahren Sie über 'Labels'.\n3. Klicken Sie auf 'Pre/post/night market price label', um es ein- oder auszuschalten.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Chart ausblenden/öffnen",
        desc: "Verwenden Sie das Augensymbol oben, um den Chart auszublenden/anzuzeigen.\n\nDas Quadrat-Symbol daneben öffnet den Chart direkt im Vollbildmodus auf TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoomen und zurücksetzen",
        desc: "Verwenden Sie die Plus/Minus-Symbole oben, um die Charthöhe anzupassen.\n\nKlicken Sie auf das Kreissymbol, um zur Standardansicht zurückzukehren.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "News-Feed aktualisieren",
        desc: "Um die neuesten Artikel manuell abzurufen, klicken Sie auf den Aktualisierungsbutton neben dem Momentum-Scan oder wechseln Sie zu einem anderen Ticker.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Ticker verwalten & sortieren",
        desc: "Hinzufügen / Bearbeiten: Klicken Sie auf '+', um einen Ticker hinzuzufügen, oder auf das Stiftsymbol (✏).\n\nSortieren: Klicken und ziehen Sie einen Ticker nach links oder rechts.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Sprache ändern",
        desc: "Verwenden Sie das Dropdown-Menü oben rechts in der Erweiterung, um Ihre bevorzugte Sprache auszuwählen.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Dunkel-/Hellmodus umschalten",
        desc: "Klicken Sie auf das Sonnen-/Mondsymbol (☀️/🌙) neben der Sprachauswahl, um zwischen den Designs zu wechseln.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  es: {
    autoRefreshLabel: "Actualización automática:",
    exchangeLabel: "Mercado / Bolsa:",
    stockTipHeader: "📈 Escáner de impulso",
    refreshBtnTitle: "Actualización manual",
    addApiBtn: "+ Añadir Endpoint API",
    editTickerTitle: "Editar Símbolo Ticker",
    editPromptLabel: "Introducir Ticker (ej. MSFT, AAPL):",
    earningsTitle: "Resultados y Estimaciones",
    earningsDesc: "Resumen de estimaciones, cifras trimestrales y análisis financiero.",
    earningsLink: "Ver análisis en Yahoo Finance ↗",
    insidersTitle: "Transacciones de Insider",
    insidersDesc: "Resumen de compras y ventas de iniciados principales.",
    insidersLink: "Ver detalles en Yahoo Finance ↗",
    holdersTitle: "Participaciones Institucionales",
    holdersDesc: "Resumen de propietarios institucionales y principales accionistas.",
    holdersLink: "Ver propiedad en Yahoo Finance ↗",
    stockTipDesc: "Fuerte impulso para {ticker} ({score}/10).",
    noTipAvailable: "Escaneando mercado...",
    tipDisclaimer: "Escaneo automático de tendencia a 6 meses, compras de insiders, principales accionistas, resultados trimestrales, dividendo y noticias. No es asesoramiento de inversión.",
    tipReasons: { trend: "6M {v}", today: "Hoy {v}", insider: "Compras de insiders", famous: "En cartera de {v}", quarter: "Trimestre fuerte", dividend: "Dividendo {v}", news: "Noticias positivas" },
    smallCapsToggle: { off: "Pequeñas empresas: NO - solo empresas de más de 300 M USD con tendencia estable. Haga clic para incluirlas (mayor riesgo).", on: "Pequeñas empresas: SÍ - incluidas empresas pequeñas de alto riesgo. Haga clic para desactivar." },
    noNews: "No se encontraron artículos recientes para este símbolo.",
    tipsMenuBtn: "💡 Consejos ▾",
    watchVideo: "🎥 Ver Video Tutorial ↗",
    closeModal: "Cerrar",
    tipsData: [
      {
        title: "📈 Escáner de impulso: qué significan los iconos",
        desc: "El escáner revisa todas las acciones del mercado elegido y muestra la mejor, con una puntuación de 1 a 10.\n\n📈 Tendencia a 6 meses: +20-100 % = 2 pts, +10-20 % o hasta +150 % = 1 pt\n⚡ Subida de hoy de +3 % o más: 1 pt\n👤 Compras de insiders en los últimos 6 meses: 2 pts (solo EE. UU.)\n⭐ Inversor famoso entre los 10 mayores accionistas: 2 pts (solo EE. UU.)\n📊 Último trimestre sólido (beneficio, ingresos, por encima de lo previsto): hasta 2 pts\n💰 Rentabilidad por dividendo del 3-12 %: 1 pt\n📰 Titulares positivos: hasta 2 pts (las noticias negativas restan)\n\nSolo se incluyen acciones por encima de su media de 50 días.\n\nBotón S: apagado = solo empresas de más de 300 M USD con tendencia estable. Encendido = incluye empresas pequeñas de mayor riesgo.\n\nPase el ratón sobre la puntuación para ver por qué se eligió la acción.\n\nEscaneo automático, no es asesoramiento de inversión."
      },
      {
        title: "Mostrar valores Máx/Mín",
        desc: "1. Haga clic en la rueda dentada (⚙️) en la esquina inferior derecha del gráfico.\n2. Vaya a 'Labels' (Etiquetas).\n3. Marque 'High and low price labels'.\n4. Para mostrar líneas, vaya a 'Lines'.\n5. Marque 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Mostrar/Ocultar Precio Overnight",
        desc: "1. Haga clic en la rueda dentada (⚙️) en la esquina inferior derecha del gráfico.\n2. Pase el ratón sobre 'Labels' (Etiquetas).\n3. Haga clic en 'Pre/post/night market price label' para alternarlo.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Ocultar/abrir gráfico",
        desc: "Use el icono de ojo (arriba) para ocultar/mostrar el gráfico.\n\nEl icono de cuadrado al lado abre el gráfico en pantalla completa en TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoom y restablecer gráfico",
        desc: "Use los iconos de más/menos arriba para ajustar la altura del gráfico.\n\nHaga clic en el icono circular para restablecer la vista predeterminada.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Actualizar sección de noticias",
        desc: "Para obtener los últimos artículos manualmente, haga clic en el botón de actualización junto al Escáner de impulso, o cambie de ticker para recargar.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Gestionar y ordenar tickers",
        desc: "Añadir / Editar: Haga clic en '+' para añadir un ticker, o en el icono de lápiz (✏️).\n\nOrdenar: Haga clic y arrastre cualquier botón de ticker hacia la izquierda o derecha.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Cambiar idioma",
        desc: "Use el menú desplegable en la parte superior derecha de la extensión para seleccionar su idioma preferido.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Alternar modo oscuro/claro",
        desc: "Haga clic en el icono de sol/luna (☀️/🌙) junto al selector de idioma para cambiar de tema.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  fr: {
    autoRefreshLabel: "Actualisation auto :",
    exchangeLabel: "Marché / Bourse :",
    stockTipHeader: "📈 Scan momentum",
    refreshBtnTitle: "Actualisation manuelle",
    addApiBtn: "+ Ajouter un Endpoint API",
    editTickerTitle: "Modifier le Ticker",
    editPromptLabel: "Entrer le Ticker (ex. TTE, OR):",
    earningsTitle: "Résultats & Estimations",
    earningsDesc: "Aperçu des estimations, chiffres trimestrales et analyse financière.",
    earningsLink: "Voir l'analyse sur Yahoo Finance ↗",
    insidersTitle: "Transactions d'initiés",
    insidersDesc: "Aperçu des achats et ventes des principaux initiés.",
    insidersLink: "Voir les détails sur Yahoo Finance ↗",
    holdersTitle: "Détentions institutionnelles",
    holdersDesc: "Aperçu des propriétaires institutionnels et actionnaires majeurs.",
    holdersLink: "Voir l'actionnariat sur Yahoo Finance ↗",
    stockTipDesc: "Forte dynamique pour {ticker} ({score}/10).",
    noTipAvailable: "Analyse du marché...",
    tipDisclaimer: "Analyse automatique de la tendance à 6 mois, des achats d'initiés, des principaux actionnaires, des résultats trimestriels, du dividende et des actualités. Pas un conseil en investissement.",
    tipReasons: { trend: "6M {v}", today: "Auj. {v}", insider: "Achats d'initiés", famous: "Détenu par {v}", quarter: "Trimestre solide", dividend: "Dividende {v}", news: "Actualités positives" },
    smallCapsToggle: { off: "Petites capitalisations : NON - seulement les sociétés de plus de 300 M USD à tendance régulière. Cliquez pour les inclure (risque plus élevé).", on: "Petites capitalisations : OUI - petites sociétés à risque élevé incluses. Cliquez pour désactiver." },
    noNews: "Aucun article récent trouvé pour ce symbole.",
    tipsMenuBtn: "💡 Astuces ▾",
    watchVideo: "🎥 Voir le Tuto Vidéo ↗",
    closeModal: "Fermer",
    tipsData: [
      {
        title: "📈 Scan momentum : signification des icônes",
        desc: "Le scan analyse toutes les actions du marché choisi et affiche la meilleure, notée de 1 à 10.\n\n📈 Tendance sur 6 mois : +20-100 % = 2 pts, +10-20 % ou jusqu'à +150 % = 1 pt\n⚡ Hausse du jour de +3 % ou plus : 1 pt\n👤 Achats d'initiés sur les 6 derniers mois : 2 pts (États-Unis uniquement)\n⭐ Investisseur célèbre parmi les 10 principaux actionnaires : 2 pts (États-Unis uniquement)\n📊 Dernier trimestre solide (bénéfice, chiffre d'affaires, au-dessus des prévisions) : jusqu'à 2 pts\n💰 Rendement du dividende de 3-12 % : 1 pt\n📰 Titres d'actualité positifs : jusqu'à 2 pts (les mauvaises nouvelles retirent des points)\n\nSeules les actions au-dessus de leur moyenne sur 50 jours sont retenues.\n\nBouton S : désactivé = seulement les sociétés de plus de 300 M USD à tendance régulière. Activé = petites sociétés plus risquées incluses.\n\nSurvolez la note pour voir pourquoi l'action a été choisie.\n\nAnalyse automatique, pas un conseil en investissement."
      },
      {
        title: "Afficher les valeurs Haut/Bas",
        desc: "1. Cliquez sur l'icône d'engrenage (⚙) en bas à droite du graphique.\n2. Allez dans 'Labels' (Étiquettes).\n3. Cochez 'High and low price labels'.\n4. Pour afficher les lignes, allez dans 'Lines'.\n5. Cochez 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Afficher/Masquer le prix Overnight",
        desc: "1. Cliquez sur l'icône d'engrenage (⚙️) en bas à droite du graphique.\n2. Survolez 'Labels' (Étiquettes).\n3. Cliquez sur 'Pre/post/night market price label' pour l'activer ou le désactiver.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Masquer/ouvrir le graphique",
        desc: "Utilisez l'icône d'œil en haut pour masquer/afficher le graphique.\n\nL'icône de carré à côté ouvre le graphique en plein écran sur TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoomer et réinitialiser",
        desc: "Utilisez les icicônes plus/moins en haut pour ajuster la hauteur du graphique.\n\nCliquez sur l'icône circulaire pour réinitialiser la vue par défaut.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Actualiser le fil d'actualités",
        desc: "Pour récupérer manuellement les derniers articles, cliquez sur le bouton d'actualisation à côté du Scan momentum, ou changez de ticker.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Gérer et organiser les tickers",
        desc: "Ajouter / Modifier : Cliquez sur '+' pour ajouter un ticker ou sur l'icône de crayon (✏).\n\nOrganiser : Glissez-déposez un bouton de ticker à gauche ou à droite.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Changer de langue",
        desc: "Utilisez le menu déroulant en haut à droite de l'extension pour sélectionner votre langue préférée.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Basculer en mode sombre/clair",
        desc: "Cliquez sur l'icône soleil/lune (☀/🌙) à côté du sélecteur de langue pour changer de thème.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  it: {
    autoRefreshLabel: "Aggiornamento auto:",
    exchangeLabel: "Mercato / Borsa:",
    stockTipHeader: "📈 Scansione momentum",
    refreshBtnTitle: "Aggiornamento manuale",
    addApiBtn: "+ Aggiungi Endpoint API",
    editTickerTitle: "Modifica Ticker",
    editPromptLabel: "Inserisci Ticker (es. ENEL, MSFT):",
    earningsTitle: "Utili e Stime",
    earningsDesc: "Panoramica delle stime, dati trimestrali e analisi finanziaria.",
    earningsLink: "Visualizza analisi su Yahoo Finance ↗",
    insidersTitle: "Operazioni Insider",
    insidersDesc: "Panoramica di acquisti e vendite dei principali insider.",
    insidersLink: "Visualizza dettagli su Yahoo Finance ↗",
    holdersTitle: "Partecipazioni Istituzionali",
    holdersDesc: "Panoramica dei proprietari istituzionali e principali azionisti.",
    holdersLink: "Visualizza proprietà su Yahoo Finance ↗",
    stockTipDesc: "Forte slancio per {ticker} ({score}/10).",
    noTipAvailable: "Scansione mercato...",
    tipDisclaimer: "Scansione automatica di trend a 6 mesi, acquisti insider, principali azionisti, risultati trimestrali, dividendo e notizie. Non è una consulenza finanziaria.",
    tipReasons: { trend: "6M {v}", today: "Oggi {v}", insider: "Acquisti insider", famous: "Detenuto da {v}", quarter: "Trimestre forte", dividend: "Dividendo {v}", news: "Notizie positive" },
    smallCapsToggle: { off: "Small cap: NO - solo società oltre 300 mln USD con trend costante. Clicca per includerle (rischio più alto).", on: "Small cap: SÌ - incluse piccole società ad alto rischio. Clicca per disattivare." },
    noNews: "Nessun articolo recente trovato per questo simbolo.",
    tipsMenuBtn: "💡 Suggerimenti ▾",
    watchVideo: "🎥 Guarda il Video Tutorial ↗",
    closeModal: "Chiudi",
    tipsData: [
      {
        title: "📈 Scansione momentum: significato delle icone",
        desc: "La scansione controlla tutte le azioni del mercato scelto e mostra la migliore, con un punteggio da 1 a 10.\n\n📈 Trend a 6 mesi: +20-100% = 2 pt, +10-20% o fino a +150% = 1 pt\n⚡ Rialzo di oggi del +3% o più: 1 pt\n👤 Acquisti insider negli ultimi 6 mesi: 2 pt (solo USA)\n⭐ Investitore famoso tra i primi 10 azionisti: 2 pt (solo USA)\n📊 Ultimo trimestre forte (utile, ricavi, sopra le stime): fino a 2 pt\n💰 Rendimento da dividendo del 3-12%: 1 pt\n📰 Titoli di notizie positivi: fino a 2 pt (le notizie negative tolgono punti)\n\nSono incluse solo le azioni sopra la media a 50 giorni.\n\nPulsante S: spento = solo società oltre 300 mln USD con trend costante. Acceso = incluse piccole società a rischio più alto.\n\nPassa il mouse sul punteggio per vedere perché è stata scelta l'azione.\n\nScansione automatica, non è una consulenza finanziaria."
      },
      {
        title: "Mostra valori Min/Max",
        desc: "1. Clicca sull'icona a ingranaggio (⚙️) in basso a destra nel grafico.\n2. Vai su 'Labels' (Etichette).\n3. Spunta 'High and low price labels'.\n4. Per mostrare le linee, vai su 'Lines'.\n5. Spunta 'High and low price lines'.",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "Mostra/Nascondi Prezzo Overnight",
        desc: "1. Clicca sull'icona a ingranaggio (⚙) in basso a destra nel grafico.\n2. Passa il mouse su 'Labels' (Etichette).\n3. Clicca su 'Pre/post/night market price label' per attivarlo o disattivarlo.",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Nascondi/apri grafico",
        desc: "Usa l'icona dell'occhio in alto per nascondere/mostrare il grafico.\n\nL'icona quadrata accanto apre il grafico a schermo intero su TradingView.",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoom e ripristina grafico",
        desc: "Usa le icone più/meno in alto per regolare l'altezza del grafico.\n\nClicca sull'icona circolare per ripristiano la vista predefinita.",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Aggiorna feed notizie",
        desc: "Per recuperare manualmente gli ultimi articoli, clicca sul pulsante di aggiornamento accanto alla Scansione momentum o cambia ticker.",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Gestisci e ordina i ticker",
        desc: "Aggiungi / Modifica: Clicca su '+' per aggiungere un ticker o sull'icona della matita (✏️).\n\nOrdina: Clicca e trascina un ticker a sinistra o a destra.",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Cambia lingua",
        desc: "Usa il menu a discesa in alto a destra nell'estensione per selezionare la tua lingua preferita.",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Alterna modalità scura/chiara",
        desc: "Clicca sull'icona sole/luna (☀/🌙) accanto al selettore della lingua per cambiare tema.",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  ja: {
    autoRefreshLabel: "自動更新:",
    exchangeLabel: "市場 / 取引所:",
    stockTipHeader: "📈 モメンタムスキャン",
    refreshBtnTitle: "手動更新",
    addApiBtn: "+ APIエンドポイントを追加",
    editTickerTitle: "ティッカー記号を編集",
    editPromptLabel: "ティッカーを入力 (例: MSFT, AAPL):",
    earningsTitle: "収益と予想",
    earningsDesc: "予想、四半期数値、財務分析の概要。",
    earningsLink: "Yahoo Financeで分析を見る ↗",
    insidersTitle: "インサイダー取引",
    insidersDesc: "主要インサイダーの売買の概要。",
    insidersLink: "Yahoo Financeで詳細を見る ↗",
    holdersTitle: "機関投資家保有",
    holdersDesc: "機関投資家の所有者と大株主の概要。",
    holdersLink: "Yahoo Financeで保有状況を見る ↗",
    stockTipDesc: "{ticker}の強いモメンタム ({score}/10)。",
    noTipAvailable: "市場をスキャン中...",
    tipDisclaimer: "6ヶ月トレンド、インサイダー買い、大株主、四半期決算、配当、ニュースの自動スキャンです。投資助言ではありません。",
    tipReasons: { trend: "6ヶ月 {v}", today: "本日 {v}", insider: "インサイダー買い", famous: "{v}が保有", quarter: "好決算", dividend: "配当 {v}", news: "好材料ニュース" },
    smallCapsToggle: { off: "小型株：オフ - 時価総額3億ドル超で安定トレンドの銘柄のみ。クリックで小型株を含める（高リスク）。", on: "小型株：オン - 高リスクの小型株を含みます。クリックでオフ。" },
    noNews: "このシンボルの最近のニュース記事は見つかりませんでした。",
    tipsMenuBtn: "💡 ヒント ▾",
    watchVideo: "🎥 動画チュートリアルを見る ↗",
    closeModal: "閉じる",
    tipsData: [
      {
        title: "📈 モメンタムスキャン：アイコンの意味",
        desc: "モメンタムスキャンは選択した市場の全銘柄をチェックし、最も条件に合う銘柄を1〜10点で表示します。\n\n📈 6ヶ月トレンド：+20〜100％ = 2点、+10〜20％または+150％まで = 1点\n⚡ 本日+3％以上の上昇：1点\n👤 過去6ヶ月のインサイダー買い：2点（米国のみ）\n⭐ 上位10株主に著名投資家：2点（米国のみ）\n📊 直近四半期が好調（利益・売上・予想超え）：最大2点\n💰 配当利回り3〜12％：1点\n📰 好材料のニュース見出し：最大2点（悪材料は減点）\n\n50日移動平均を上回る銘柄のみが対象です。\n\nSボタン：オフ = 時価総額3億ドル超で安定トレンドの銘柄のみ。オン = 高リスクの小型株も含めます。\n\nスコアにマウスを合わせると、現在の銘柄が選ばれた理由を表示します。\n\n自動スキャンであり、投資助言ではありません。"
      },
      {
        title: "高値・安値ラベルを表示",
        desc: "1. グラフ右下の歯車アイコン (⚙️) をクリックします。\n2. 「Labels」 (ラベル) に移動します。\n3. 「High and low price labels」にチェックを入れます。\n4. ラインを表示するには、「Lines」に移動します。\n5. 「High and low price lines」にチェックを入れます。",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "オーバーナイト価格の表示/非表示",
        desc: "1. グラフ右下の歯車アイコン (⚙️) をクリックします。\n2. 「Labels」 (ラベル) にカーソルを合わせます。\n3. 「Pre/post/night market price label」をクリックして切り替えます。",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "チャートの表示/非表示",
        desc: "上部の目のアイコンを使用してチャートを非表示/表示します。\n\nその隣の四角いアイコンでTradingViewのフルスクリーンが開きます。",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "ズームとリセット",
        desc: "上部のプラス/マイナスアイコンでウィンドウ内のチャートの高さを調整します。\n\n丸いアイコンをクリックするとデフォルトの表示に戻ります。",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "ニュースフィードを更新",
        desc: "最新の記事を手動で取得するには、モメンタムスキャンの横にある更新ボタンをクリックするか、別のティッカーに切り替えます。",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "ティッカーの管理と並べ替え",
        desc: "追加 / 編集: 「+」をクリックして新しいティッカーを追加するか、鉛筆アイコン (✏️) をクリックします。\n\n並べ替え: ティッカーボタンをドラッグして左右に移動させます。",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "言語の変更",
        desc: "拡張機能の右上にあるドロップダウンメニューからお好みの言語を選択してください。",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "ダーク/ライトモードの切り替え",
        desc: "言語選択の横にある太陽/月のアイコン (☀️/🌙) をクリックしてテーマを切り替えます。",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  },
  zh: {
    autoRefreshLabel: "自动刷新:",
    exchangeLabel: "市场 / 交易所:",
    stockTipHeader: "📈 动能扫描",
    refreshBtnTitle: "手动刷新",
    addApiBtn: "+ 添加 API 端点",
    editTickerTitle: "编辑代码符号",
    editPromptLabel: "输入代码 (例如: MSFT, 600519):",
    earningsTitle: "盈利与预测",
    earningsDesc: "预测、季度数据和财务分析概览。",
    earningsLink: "在 Yahoo Finance 上查看分析 ↗",
    insidersTitle: "内部交易",
    insidersDesc: "主要内部人士买卖概览。",
    insidersLink: "在 Yahoo Finance 上查看详情 ↗",
    holdersTitle: "机构持股",
    holdersDesc: "机构投资者和主要股东概览。",
    holdersLink: "在 Yahoo Finance 上查看持股 ↗",
    stockTipDesc: "{ticker} 动能强劲 ({score}/10)。",
    noTipAvailable: "正在扫描市场...",
    tipDisclaimer: "基于6个月趋势、内部人买入、主要股东、季度业绩、股息和新闻的自动扫描，不构成投资建议。",
    tipReasons: { trend: "6个月 {v}", today: "今日 {v}", insider: "内部人买入", famous: "{v}持有", quarter: "季度业绩强劲", dividend: "股息 {v}", news: "利好新闻" },
    smallCapsToggle: { off: "小盘股：关 - 仅限市值超过3亿美元且趋势稳定的公司。点击以包含小盘股（风险更高）。", on: "小盘股：开 - 已包含高风险小公司。点击关闭。" },
    noNews: "未找到该代码的近期新闻文章。",
    tipsMenuBtn: "💡 提示 ▾",
    watchVideo: "🎥 观看视频教程 ↗",
    closeModal: "关闭",
    tipsData: [
      {
        title: "📈 动能扫描：图标含义",
        desc: "动能扫描会检查所选市场的全部股票，并显示最符合条件的一只，评分1-10。\n\n📈 6个月趋势：+20-100% = 2分，+10-20%或最高+150% = 1分\n⚡ 今日上涨3%或以上：1分\n👤 过去6个月内部人买入：2分（仅限美国）\n⭐ 前10大股东中有知名投资者：2分（仅限美国）\n📊 上季度业绩强劲（利润、收入、超出预期）：最多2分\n💰 股息率3-12%：1分\n📰 利好新闻标题：最多2分（利空新闻扣分）\n\n仅包括股价高于50日均线的股票。\n\nS按钮：关 = 仅限市值超过3亿美元且趋势稳定的公司。开 = 包含风险更高的小公司。\n\n将鼠标悬停在评分上，可查看当前股票的入选原因。\n\n自动扫描，不构成投资建议。"
      },
      {
        title: "Show High/Low values",
        desc: "1. 点击图表右下角的齿轮图标 (⚙️)。\n2. 转到 'Labels' (标签)。\n3. 勾选 'High and low price labels'。\n4. 要显示线条，请转到 'Lines'。\n5. 勾选 'High and low price lines'。",
        video: "https://youtube.com/shorts/YOUR_HILO_VIDEO_ID"
      },
      {
        title: "显示/隐藏隔夜价格",
        desc: "1. 点击图表右下角的齿轮图标 (⚙️)。\n2. 将鼠标悬停在 'Labels' (标签) 上。\n3. 点击 'Pre/post/night market price label' 进行切换。",
        video: "https://youtube.com/shorts/YOUR_OVERNIGHT_VIDEO_ID"
      },
      {
        title: "Hide/Open chart",
        desc: "Use the eye icon at the top to hide/show the chart。\n\nThe square icon next to it fully opens the chart fullscreen on TradingView。",
        video: "https://youtube.com/shorts/YOUR_HIDE_VIDEO_ID"
      },
      {
        title: "Zoom and reset chart",
        desc: "Use the plus/minus icons at the top to adjust the chart height within the window。\n\nClick the circle icon to reset it to the default view。",
        video: "https://youtube.com/shorts/YOUR_ZOOM_VIDEO_ID"
      },
      {
        title: "Update news feed",
        desc: "To manually fetch the latest articles, click the refresh button (spinning arrows) next to the Momentum Scan, or switch to another ticker to trigger a reload。",
        video: "https://youtube.com/shorts/YOUR_NEWS_VIDEO_ID"
      },
      {
        title: "Manage & arrange tickers",
        desc: "Add / Edit: Click the '+' to add a new ticker, or the pencil icon (✏️) to edit an existing one。\n\nArrange: Click and drag any ticker button left or right to change its position in the list。",
        video: "https://youtube.com/shorts/YOUR_TICKER_VIDEO_ID"
      },
      {
        title: "Change language",
        desc: "Use the dropdown menu at the top right of the extension to select your preferred language。",
        video: "https://youtube.com/shorts/YOUR_LANG_VIDEO_ID"
      },
      {
        title: "Toggle Dark/Light Mode",
        desc: "Click the sun/moon icon (☀️/🌙) next to the language selector to switch between dark and light themes。",
        video: "https://youtube.com/shorts/YOUR_THEME_VIDEO_ID"
      }
    ]
  }
};

// --- NEW: Lightweight Charts Globals ---
let activeChartInstance = null;
let activeCandleSeries = null;
let activeLastCandle = null;

async function fetchHistoricalOHLC(yahooSymbol, interval = "1d", range = "3mo") {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=${interval}&range=${range}`;
    const response = await fetch(url);
    const data = await response.json();

    // SAFETY CHECK: If Yahoo returns null or no results, stop immediately
    if (!data.chart || !data.chart.result || data.chart.result === null || data.chart.result.length === 0) {
      return [];
    }

    const result = data.chart.result[0];
    const timestamps = result.timestamp;
    const quote = result.indicators.quote[0];

    let chartData = [];
    let lastTime = 0; 

    if (timestamps && quote) {
      for (let i = 0; i < timestamps.length; i++) {
        if (quote.open[i] !== null && quote.close[i] !== null && timestamps[i] > lastTime) {
          chartData.push({
            time: timestamps[i],
            open: quote.open[i],
            high: quote.high[i],
            low: quote.low[i],
            close: quote.close[i],
          });
          lastTime = timestamps[i];
        }
      }
    }
    return chartData;
  } catch (error) {
    console.error("Error fetching historical data:", error);
    return [];
  }
}

// Fetch OHLC bars between two unix timestamps (used to lazy-load older history in STD view)
async function fetchHistoricalOHLCBetween(yahooSymbol, interval, period1, period2) {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=${interval}&period1=${period1}&period2=${period2}`;
    const data = await (await fetch(url)).json();
    const result = data?.chart?.result?.[0];
    if (!result || !result.timestamp) return [];
    const q = result.indicators.quote[0];
    const bars = [];
    let last = 0;
    for (let i = 0; i < result.timestamp.length; i++) {
      const t = result.timestamp[i];
      if (q.open[i] !== null && q.close[i] !== null && t > last) {
        bars.push({ time: t, open: q.open[i], high: q.high[i], low: q.low[i], close: q.close[i] });
        last = t;
      }
    }
    return bars;
  } catch (e) {
    console.error("Older history fetch failed:", e);
    return [];
  }
}

// Helper to get custom proxy URL from storage, defaulting to VM100 IP
async function getProxyBaseUrl() {
  const result = await chrome.storage.local.get(['customProxyUrl']);
  return result.customProxyUrl || 'http://192.168.0.106:5001';
}

// --- TWELVE DATA REST QUOTE (fallback when Yahoo returns nothing) ---
let tdQuoteBlockedUntil = 0;
const tdQuoteCache = {};

async function fetchTwelveDataQuote(safeTicker) {
  try {
    if (!state.isPro || (state.apiProvider || "twelvedata") !== "twelvedata") return null;
    const key = state.apiKeys && state.apiKeys.twelvedata ? state.apiKeys.twelvedata : "";
    if (!key || Date.now() < tdQuoteBlockedUntil) return null;

    // Free plan covers US stocks, crypto and forex only
    const isUSStock = (!state.assetClass || state.assetClass === "stocks") && ["NASDAQ", "NYSE", "DJI"].includes(state.marketPrefix);
    if (!isUSStock && state.assetClass !== "crypto" && state.assetClass !== "forex") return null;

    let sym = safeTicker;
    if (state.assetClass === "crypto") sym = `${safeTicker.replace("-USD", "").replace("USD", "")}/USD`;
    else if (state.assetClass === "forex" && safeTicker.length === 6) sym = `${safeTicker.substring(0, 3)}/${safeTicker.substring(3, 6)}`;

    // Don't spend more than one credit per symbol every 20 seconds
    const cached = tdQuoteCache[sym];
    if (cached && Date.now() - cached.t < 20000) return cached.data;

    const res = await fetch(`https://api.twelvedata.com/quote?symbol=${encodeURIComponent(sym)}&apikey=${encodeURIComponent(key)}`);
    const d = await res.json();

    if (d.status === "error" || (d.code && d.code !== 200)) {
      if (d.code === 429) {
        const daily = /day|daily/i.test(d.message || "");
        const now = new Date();
        const utcMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
        tdQuoteBlockedUntil = daily ? utcMidnight : Date.now() + 60000;
        console.warn(`[Twelve Data REST] Rate limit hit (${daily ? "daily" : "per-minute"}); pausing REST fallback.`);
      } else {
        console.warn("[Twelve Data REST] Request failed:", d.message || d);
      }
      return null;
    }

    const price = parseFloat(d.close);
    if (!isFinite(price)) return null;
    const prev = parseFloat(d.previous_close);
    const change = isFinite(prev) ? price - prev : (parseFloat(d.change) || 0);
    const pct = isFinite(prev) && prev > 0 ? (change / prev) * 100 : (parseFloat(d.percent_change) || 0);

    const data = { price, change, pct, currency: d.currency || "" };
    tdQuoteCache[sym] = { t: Date.now(), data };
    return data;
  } catch (e) {
    console.warn("[Twelve Data REST] Error:", e);
    return null;
  }
}

// ===== IBKR DIRECT MODE (talks straight to the Client Portal Gateway, no proxy) =====
// Used when the IBKR address starts with https:// (e.g. https://localhost:5000). http:// keeps the old proxy mode.
const IBKR_DIRECT_MARKETS = {
  OSE: { ex: ["OSE"], ccy: "NOK" }, OMXSTO: { ex: ["SFB"], ccy: "SEK" }, OMXC: { ex: ["CPH"], ccy: "DKK" },
  EPA: { ex: ["SBF"], ccy: "EUR" }, AMS: { ex: ["AEB"], ccy: "EUR" }, EBR: { ex: ["ENEXT.BE"], ccy: "EUR" },
  ELI: { ex: ["BVL"], ccy: "EUR" }, XETR: { ex: ["IBIS", "XETRA"], ccy: "EUR" },
  NASDAQ: { ex: ["NASDAQ"], ccy: "USD" }, NYSE: { ex: ["NYSE"], ccy: "USD" }
};
const ibkrDirect = { primed: false, lastTickle: 0, conids: new Map() };

async function ibkrDirectFetch(baseUrl, path, options) {
  const res = await fetch(`${baseUrl}/v1/api${path}`, Object.assign({ credentials: "include" }, options || {}));
  const type = res.headers.get("content-type") || "";
  if (res.status === 401 || !type.includes("application/json")) {
    ibkrDirect.primed = false;
    throw new Error("IBKR gateway not logged in");
  }
  return res.json();
}

async function ibkrDirectKeepAlive(baseUrl) {
  if (Date.now() - ibkrDirect.lastTickle < 55000) return;
  ibkrDirect.lastTickle = Date.now();
  const d = await ibkrDirectFetch(baseUrl, "/tickle", { method: "POST" });
  const auth = d && d.iserver && d.iserver.authStatus;
  if (auth && auth.connected && !auth.authenticated) ibkrDirectFetch(baseUrl, "/iserver/reauthenticate", { method: "POST" }).catch(() => {});
  if (auth && !auth.authenticated) ibkrDirect.primed = false;
}

async function ibkrDirectContract(baseUrl, symbol, market) {
  const key = `${symbol}|${market}`;
  const hit = ibkrDirect.conids.get(key);
  if (hit && Date.now() - hit.t < (hit.c ? 86400000 : 600000)) return hit.c;
  const list = [];
  // Share classes: TickerPulse writes NOVO-B / REJL_B, IBKR writes "NOVO B" (with a space). Try the plain symbol first, then the spaced one.
  const variants = [symbol];
  const spaced = symbol.replace(/[-_.]+/g, " ").trim();
  if (spaced !== symbol) variants.push(spaced);
  for (const sym of variants) {
    if (list.length) break;
    const stocks = await ibkrDirectFetch(baseUrl, `/trsrv/stocks?symbols=${encodeURIComponent(sym)}`);
    for (const entry of (stocks && stocks[sym]) || []) {
      for (const c of entry.contracts || []) list.push({ conid: c.conid, exchange: c.exchange || "", isUS: c.isUS });
    }
    if (!list.length) {
      const sec = await ibkrDirectFetch(baseUrl, `/iserver/secdef/search?symbol=${encodeURIComponent(sym)}`);
      if (Array.isArray(sec)) for (const x of sec) if (x.conid) list.push({ conid: x.conid, exchange: x.description || "", isUS: undefined });
    }
  }
  let pick = null;
  const m = IBKR_DIRECT_MARKETS[market];
  if (list.length) {
    if (m) {
      pick = list.find(c => m.ex.includes(String(c.exchange).toUpperCase()));
      if (!pick) { const wantUS = market === "NASDAQ" || market === "NYSE"; pick = list.find(c => c.isUS === wantUS); }
    }
    if (!pick) pick = list[0];
  }
  ibkrDirect.conids.set(key, { t: Date.now(), c: pick });
  console.log(`[IBKR direct] ${symbol}${market ? "@" + market : ""} -> ${pick ? "conid " + pick.conid + " (" + (pick.exchange || "?") + ")" : "NOT FOUND, using Yahoo"}`);
  return pick;
}

async function ibkrDirectQuote(baseUrl, symbol, market, isStockClass) {
  const mk = isStockClass ? String(market || "").toUpperCase() : "";
  await ibkrDirectKeepAlive(baseUrl);
  if (!ibkrDirect.primed) { await ibkrDirectFetch(baseUrl, "/iserver/accounts"); ibkrDirect.primed = true; }
  const contract = await ibkrDirectContract(baseUrl, symbol, mk);
  if (!contract) { window.ibkrWhy = "IBKR has no contract named " + symbol; return null; }
  let item = null;
  for (let i = 0; i < 4 && !item; i++) { // the first snapshot for a contract is usually empty
    const data = await ibkrDirectFetch(baseUrl, `/iserver/marketdata/snapshot?conids=${contract.conid}&fields=31,82,83,6509`);
    const it = Array.isArray(data) ? data[0] : null;
    if (it && it["31"] != null) item = it; else await new Promise(r => setTimeout(r, 400));
  }
  if (!item) { window.ibkrWhy = "IBKR returned no price for " + symbol + " (market data subscription for this exchange missing?)"; return null; }
  window.ibkrWhy = "";
  const num = v => { const n = parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, "")); return Number.isFinite(n) ? n : 0; };
  const price = num(item["31"]), change = num(item["82"]);
  let pct = num(item["83"]);
  if (pct === 0 && change !== 0 && price > 0 && price - change > 0) pct = (change / (price - change)) * 100;
  return { symbol, price, change, pct, currency: (IBKR_DIRECT_MARKETS[mk] && IBKR_DIRECT_MARKETS[mk].ccy) || "", exchange: contract.exchange || "", availability: String(item["6509"] || "") };
}
// ===== END IBKR DIRECT MODE =====

async function fetchStockPriceData(rawTicker) {
  try {
    const safeTicker = rawTicker.trim().toUpperCase();
    let yahooSymbol = safeTicker;
    
    // --- INTERACTIVE BROKERS ROUTING ---
    // IBKR is only used for stocks. Indices, commodities, forex and crypto use symbols IBKR would match to unrelated stocks (e.g. SPX -> a $0.19 stock).
    const ibkrEligible = !state.assetClass || state.assetClass === "stocks";
    if (state.apiProvider === 'ibkr' && ibkrEligible) {
      try {
        // Safely extract IBKR Proxy URL from stored state, defaulting to VM100 IP
        let rawUrl = (state.apiKeys && state.apiKeys.ibkr) || state.apiKey || '';
        if (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://')) {
          rawUrl = 'https://localhost:5000';
        }
        const baseUrl = rawUrl.replace(/\/+$/, '');

        // Tell the bridge which market is selected so it picks the right listing (e.g. EQNR on Oslo, not the US ADR)
        const isStockClass = !state.assetClass || state.assetClass === "stocks";
        const marketParam = isStockClass && state.marketPrefix ? `&market=${encodeURIComponent(state.marketPrefix)}` : "";
        let data = null;
        if (baseUrl.startsWith('https://')) {
          // Direct mode: straight to the IBKR Client Portal Gateway
          data = await ibkrDirectQuote(baseUrl, safeTicker, state.marketPrefix, isStockClass);
          window.ibkrLastError = "";
        } else {
          const res = await fetch(`${baseUrl}/api/quote?symbol=${safeTicker}${marketParam}`);
          if (res.ok) {
            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
              console.warn(`[IBKR Proxy] Gateway returned HTML/non-JSON for ${safeTicker}. Skipping parse.`);
              throw new Error("IBKR returned non-JSON response");
            }
            data = await res.json();
          }
        }

        {
          if (data && data.price != null && data.price > 0) {
            const price = Number(data.price);
            let change = Number(data.change) || 0;
            let pct = 0;
            
            // Check if IBKR missed the previous close (price equals change or change is ~0)
            if (Math.abs(price - change) < 0.05 || change === 0) {
              
              // Dynamic suffix resolution based on active market prefix
          const cleanTicker = safeTicker.split('.')[0].trim();
          let ySymbol = safeTicker;

          if (state.marketPrefix === "OSE") ySymbol = `${cleanTicker}.OL`;
          else if (state.marketPrefix === "OMXSTO") ySymbol = `${cleanTicker.replace("_", "-")}.ST`;
          else if (state.marketPrefix === "OMXC") ySymbol = `${cleanTicker.replace("_", "-")}.CO`;
          else if (state.marketPrefix === "EPA") ySymbol = `${cleanTicker}.PA`;
          else if (state.marketPrefix === "AMS") ySymbol = `${cleanTicker}.AS`;
          else if (state.marketPrefix === "EBR") ySymbol = `${cleanTicker}.BR`;
          else if (state.marketPrefix === "ELI") ySymbol = `${cleanTicker}.LS`;
          else if (state.marketPrefix === "XETR") ySymbol = `${cleanTicker}.DE`;
          else if (["NASDAQ", "NYSE", "DJI"].includes(state.marketPrefix)) ySymbol = cleanTicker;

          // Cache previous close in memory so Yahoo is queried only once per session
          if (!window.ibkrPrevCloseCache) window.ibkrPrevCloseCache = {};

          if (!window.ibkrPrevCloseCache[ySymbol]) {
            try {
              let yRes = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ySymbol)}?interval=1d&range=1d`);
              if (!yRes.ok) {
                yRes = await fetch(`https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ySymbol)}?interval=1d&range=1d`);
              }

              if (yRes.ok) {
                const yData = await yRes.json();
                const meta = yData?.chart?.result?.[0]?.meta;
                const prev = meta?.chartPreviousClose || meta?.regularMarketPreviousClose || meta?.previousClose;

                if (prev && prev > 0) {
                  window.ibkrPrevCloseCache[ySymbol] = prev;
                  console.log(`[Yahoo PrevClose Success] ${ySymbol}: ${prev}`);
                }
              }
            } catch (e) {
              console.warn(`[Yahoo PrevClose Error for ${ySymbol}]:`, e);
            }
          }

              const prevClose = window.ibkrPrevCloseCache[ySymbol];

              // SANITY GUARD: Ensure previous close is in the same price ballpark (within 50% of live price)
              // This prevents wild currency jumps if a ticker mismatch ever occurs
              if (prevClose && prevClose > 0 && Math.abs(price - prevClose) / prevClose < 0.5) {
                change = price - prevClose;
                pct = (change / prevClose) * 100;
              } else {
                change = 0;
                pct = 0;
              }
            } else {
              // IBKR provided valid previous close data naturally
              const previousClose = price - change;
              pct = (change / previousClose) * 100;
            }

            return {
              price: price,
              change: change,
              pct: pct,
              currency: data.currency || "",
              isLive: true
            };
          }
        }
      } catch (err) {
        window.ibkrLastError = String(err && err.message || err);
        window.ibkrHardFail = true;
        window.ibkrWhy = "IBKR connection problem: " + window.ibkrLastError;
        console.warn(`IBKR Connection failed for ${safeTicker}. Cascading to Yahoo...`, err);
      }
    }

    // Reaching this point with IBKR selected means the bridge failed -> let the fast poll back off for a minute
    // Pause fast polling only when the gateway/session failed, not when a single ticker is simply unknown to IBKR
    if (state.apiProvider === 'ibkr' && ibkrEligible && window.ibkrHardFail) window.ibkrFailUntil = Date.now() + 60000;
    window.ibkrHardFail = false;

    // --- YAHOO FINANCE FALLBACK ---
    const indMap = { SPX: "^GSPC", IXIC: "^IXIC", NDX: "^NDX", NAS100: "^NDX", NASDAQ: "^IXIC", DJI: "^DJI", GDAXI: "^GDAXI", FTSE: "^FTSE", N225: "^N225", HSI: "^HSI", OBX: "OBX.OL", OSEBX: "^OSEBX" };

    if (indMap[safeTicker]) {
      yahooSymbol = indMap[safeTicker];
    } else if (state.assetClass === "forex") {
      yahooSymbol = `${safeTicker}=X`;
    } else if (state.assetClass === "crypto") {
      yahooSymbol = `${safeTicker.replace("-USD", "").replace("USD", "")}-USD`;
    } else if (state.assetClass === "commodities") {
      const commMap = { GOLD: "GC=F", SILVER: "SI=F", USOIL: "CL=F", UKOIL: "BZ=F", NATGAS: "NG=F", COPPER: "HG=F" };
      yahooSymbol = commMap[safeTicker] || safeTicker;
    } else if (state.marketPrefix === "OSE") {
      yahooSymbol += ".OL";
    } else if (state.marketPrefix === "OMXSTO" || state.marketPrefix === "OMX") {
      yahooSymbol = `${safeTicker.replace("_", "-")}.ST`;
    } else if (state.marketPrefix === "OMXC") {
      yahooSymbol = `${safeTicker.replace("_", "-")}.CO`;
    } else if (["EPA", "AMS", "EBR", "ELI"].includes(state.marketPrefix)) {
      if (state.marketPrefix === "EPA") yahooSymbol += ".PA";
      else if (state.marketPrefix === "AMS") yahooSymbol += ".AS";
      else if (state.marketPrefix === "EBR") yahooSymbol += ".BR";
      else if (state.marketPrefix === "ELI") yahooSymbol += ".LS";
    }

    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=1m&range=1d`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.chart && data.chart.result && data.chart.result.length > 0) {
      const result = data.chart.result[0];
      const meta = result.meta;
      const quote = result.indicators.quote[0];

      let currentPrice = meta.regularMarketPrice;
      if (!currentPrice && quote && quote.close) {
        for (let i = quote.close.length - 1; i >= 0; i--) {
          if (quote.close[i] !== null) {
            currentPrice = quote.close[i];
            break;
          }
        }
      }

      const previousClose = meta.previousClose || currentPrice;
      const change = currentPrice - previousClose;
      const pct = previousClose > 0 ? (change / previousClose) * 100 : 0;

      return {
        price: currentPrice,
        change: change,
        pct: pct,
        currency: meta.currency || ""
      };
    }
    // Yahoo returned nothing -> try Twelve Data REST (1 credit, rate-limited and cached)
    return await fetchTwelveDataQuote(safeTicker);
  } catch (error) {
    console.error("Error fetching live price:", error);
    try {
      return await fetchTwelveDataQuote(String(rawTicker).trim().toUpperCase());
    } catch (e) {
      return null;
    }
  }
}

let state = {
  activeTickerIndex: 0,
  lang: null,
  marketPrefix: "NASDAQ",
  chartTimeframe: "1Y",
  theme: "dark",
  refreshInterval: 180,
  isPro: false,
  apiProvider: "twelvedata",
  apiKeys: {
    twelvedata: "",
    finnhub: "",
    eodhd: ""
  },
  exchangeTickers: JSON.parse(JSON.stringify(EXCHANGE_TICKERS)),
  customApis: [],
  stockTip: { symbol: "--", score: 0 },
  includeSmallCaps: false,
  newsCache: {},
  chartHeight: 320,
  zoomStepCount: 0,
  chartVisible: true,
  chartViewMode: "standard",
};

let extpay;
let refreshTimer = null;
let countdownTimer = null;
let secondsRemaining = 0;
let editingTargetIndex = -1;

function formatVal(rawVal) {
  if (rawVal === undefined || rawVal === null || isNaN(rawVal)) return "0";
  const abs = Math.abs(rawVal);
  const sign = rawVal < 0 ? "-" : "";
  if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}${(abs / 1e3).toFixed(2)}K`;
  return `${rawVal}`;
}

document.addEventListener("DOMContentLoaded", async () => {
  const saved = await chrome.storage.local.get(["state"]);
  if (saved.state) {
    state = { ...state, ...saved.state };
  }
  
  // One-time reduction of the auto-refresh rate (slowest preset); user can still pick another value afterwards
  if (!state.refreshReduced) {
    state.refreshInterval = 180;
    state.refreshReduced = true;
    saveState();
  }
  const refreshSel = document.getElementById("refresh-interval-select");
  if (refreshSel) {
    [["300", "300s"], ["0", "Off"]].forEach(([val, label]) => {
      if (!Array.from(refreshSel.options).some(o => o.value === val)) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = label;
        refreshSel.appendChild(opt);
      }
    });
  }
  
  state.chartTimeframe = "1Y";

 // Initialize defaults if missing, otherwise safely merge new exchanges without overwriting user data
  if (!state.exchangeTickers || !state.exchangeTickers.NASDAQ) {
    state.exchangeTickers = JSON.parse(JSON.stringify(EXCHANGE_TICKERS));
  } else {
    for (const [market, tickers] of Object.entries(EXCHANGE_TICKERS)) {
      if (!state.exchangeTickers[market]) {
        state.exchangeTickers[market] = [...tickers];
      }
    }
  }
  if (!state.chartHeight) {
    state.chartHeight = 320;
  }
  if (state.zoomStepCount === undefined) {
    state.zoomStepCount = 0;
  }
  if (state.chartVisible === undefined) {
    state.chartVisible = true;
  }
  if (state.chartViewMode === undefined) {
    state.chartViewMode = "season";
  }
if (state.userIndicator === undefined) {
    state.userIndicator = "EMA50";
  }
  if (!state.lang) {
    try {
      const chromeLang = chrome.i18n.getUILanguage().split('-')[0].toLowerCase();
      const supportedLangs = ["en", "no", "de", "es", "fr", "it", "ja", "zh"];
      state.lang = supportedLangs.includes(chromeLang) ? chromeLang : "en";
    } catch (e) {
      state.lang = "en";
    }
    chrome.storage.local.set({ state });
  }

  if (!document.getElementById("compact-toolbar-css")) {
    const compactStyle = document.createElement("style");
    compactStyle.id = "compact-toolbar-css";
    compactStyle.innerHTML = `
      .chart-header-bar {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
    padding: 4px 6px !important;
    overflow: visible !important;
    position: relative !important;
    z-index: 100 !important;
  }
  .chart-controls-group {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    gap: 2px !important;
    justify-content: space-between !important;
    width: 100% !important;
    overflow: visible !important;
  }
  #timeframe-buttons-container {
    display: flex !important;
    flex-wrap: nowrap !important;
    gap: 2px !important;
    align-items: center !important;
    overflow: visible !important;
  }
        .ind-dropdown-container {
  position: relative;
  display: inline-block;
}

.ind-btn {
  padding: 2px 6px !important;
  font-size: 10px !important;
  height: 20px !important;
  border-radius: 3px !important;
  background-color: rgba(255, 255, 255, 0.08) !important;
  color: #d1d4dc !important;
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  cursor: pointer !important;
}

.ind-menu {
    position: absolute !important;
    top: 24px !important;
    left: 0 !important;
    background-color: #1e222d !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    border-radius: 4px !important;
    padding: 6px 8px !important;
    z-index: 99999 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    min-width: 120px !important;
    box-shadow: 0 4px 12px rgba(0,0,0,0.6) !important;
  }

.ind-menu.hidden {
  display: none !important;
}

.ind-menu label {
  font-size: 11px;
  color: #d1d4dc;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

      .tf-btn {
        padding: 2px 4px !important;
        font-size: 10px !important;
        min-width: 22px !important;
        height: 20px !important;
        border-radius: 3px !important;
        box-sizing: border-box !important;
      }
      .chart-header-top-row {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        width: 100% !important;
        font-size: 11px !important;
        gap: 4px !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
      }
    `;
    document.head.appendChild(compactStyle);
  }

  try {
    if (typeof ExtPay !== 'undefined') {
      extpay = ExtPay('stock-news-collector');
      const user = await extpay.getUser();
      if (user && user.paid) {
        state.isPro = true;
        saveState();
      }
      
      extpay.onPaid.addListener(user => {
        state.isPro = true;
        saveState();
        updateMarketsTabVisibility();
        renderCustomApiList();
        alert(state.lang === "no" ? "🎉 Betaling fullført! PRO-funksjoner er låst opp." : "🎉 Payment successful! PRO features unlocked.");
      });
    } else {
      console.warn("ExtPay script not loaded or undefined.");
    }
  } catch (e) {
    console.warn("ExtPay initialization error:", e);
  }
const indBtn = document.getElementById("ind-dropdown-btn");
  const indMenu = document.getElementById("ind-dropdown-menu");

  if (indBtn && indMenu) {
    // Toggle dropdown visibility
    indBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      indMenu.classList.toggle("hidden");
    });

    // Close menu when clicking outside
    document.addEventListener("click", () => {
      indMenu.classList.add("hidden");
    });

    indMenu.addEventListener("click", (e) => e.stopPropagation());

    // Restore checkbox states
    const activeList = Array.isArray(state.userIndicators) ? state.userIndicators : ["EMA50"];
    const checkboxes = indMenu.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach(cb => {
      cb.checked = activeList.includes(cb.value);
      cb.addEventListener("change", () => {
        state.userIndicators = Array.from(checkboxes)
          .filter(c => c.checked)
          .map(c => c.value);
          
        saveState();

        const chartContainer = document.getElementById("tradingview-chart-container");
        if (chartContainer) {
          chartContainer.innerHTML = "";
        }

        renderTradingViewChart();
      });
    });
  }

  initUI();
  initApiKeyInput();
  // --- Backup & Restore Logic ---
  const exportBtn = document.getElementById("export-settings-btn");
  const importBtn = document.getElementById("import-settings-btn");
  const importInput = document.getElementById("import-settings-input");

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const stateToExport = JSON.parse(JSON.stringify(state));
      delete stateToExport.newsCache; 
      
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(stateToExport, null, 2));
      const anchorNode = document.createElement('a');
      anchorNode.setAttribute("href", dataStr);
      anchorNode.setAttribute("download", "tickerpulse_backup.json");
      document.body.appendChild(anchorNode);
      anchorNode.click();
      anchorNode.remove();
    });
  }

  if (importBtn && importInput) {
    importBtn.addEventListener("click", () => importInput.click());
    
    importInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedState = JSON.parse(event.target.result);
          state = { ...state, ...importedState, newsCache: state.newsCache || {} };
          saveState();
          
          const msg = state.lang === "no" ? "Innstillinger importert! Utvidelsen oppdateres..." : "Settings imported! Reloading...";
          alert(msg);
          window.location.reload(); 
        } catch (err) {
          alert(state.lang === "no" ? "Ugyldig JSON-fil." : "Invalid backup file.");
        }
      };
      reader.readAsText(file);
    });
  } 
  updateMarketsTabVisibility();
  renderTickerBar();
  renderCustomApiList();
  renderTradingViewChart();
  renderTradingViewFinancials();
  renderTradingViewMarkets();
  renderTradingViewGainers();
  updateActiveStockPrice();
  renderActiveTickerNews();
  fetchAndRenderNews();
  checkMarketStatus();
  setupAutoRefresh();
  checkTipAvailability();
});

function updateMarketsTabVisibility() {
  const marketsBtn = document.getElementById("tab-markets-btn");
  const gainersBtn = document.getElementById("tab-gainers-btn");
  if (!gainersBtn) return;
  
  if (marketsBtn) marketsBtn.style.display = "inline-block";
  gainersBtn.style.display = "inline-block";
}

function getCurrentStocks() {
  // Les verdien direkte fra menyen for å unngå at tilstanden havner ut av synk
  const selectEl = document.getElementById("asset-class-select");
  const currentAsset = selectEl ? selectEl.value : (state.assetClass || "stocks");

  // Ruting for de nye aktivaklassene
  if (currentAsset === "indices") return INDICES_TICKERS;
  if (currentAsset === "forex") return FOREX_TICKERS;
  if (currentAsset === "crypto") return CRYPTO_TICKERS;
  if (currentAsset === "commodities") return COMMODITIES_TICKERS;

  // Fallback for vanlige aksjer (Stocks)
  if (!state.exchangeTickers[state.marketPrefix]) {
    state.exchangeTickers[state.marketPrefix] = EXCHANGE_TICKERS[state.marketPrefix] || ["MSFT", "AAPL", "NVDA"];
  }
  let tickers = state.exchangeTickers[state.marketPrefix];
  if (!state.isPro && tickers.length > MAX_TICKERS_FREE) {
    return tickers.slice(0, MAX_TICKERS_FREE);
  }
  return tickers;
}
function updateWidgetsTheme() {
  const marketIframe = document.getElementById("market-widget-iframe");
  const themeParam = state.theme === "light" ? "light" : "dark";

  if (marketIframe) {
    const marketSrc = `https://s.tradingview.com/embed-widget/market-overview/?locale=${state.lang}&width=100%25&height=100%25&colorTheme=${themeParam}&isTransparent=false&showChart=true&showFloatingTooltip=false&showSymbolLogo=true`;
    if (!marketIframe.src || marketIframe.src !== marketSrc) {
      marketIframe.src = marketSrc;
    }
  }
}

async function checkMarketStatus() {
  const marketBtn = document.getElementById("market-data-btn");
  if (!marketBtn) return;

  const indexMap = {
    NASDAQ: "%5EIXIC",
    NYSE: "%5ENYA",
    DJI: "%5EDJI",
    SSE: "000001.SS",
    EPA: "%5EFCHI",
    AMS: "%5EAEX",
    EBR: "%5EBFX",
    ELI: "PSI20.LS",
    OSE: "OBX.OL",
    XETR: "%5EGDAXI",
    OMXSTO: "%5EOMX",
    OMXC: "%5EOMXC25"
  };

  // Non-stock asset classes have no stock index: show the class's main ticker instead
  const benchmarks = {
    crypto: { symbol: "BTC-USD", name: "BTC" },
    forex: { symbol: "EURUSD%3DX", name: "EUR/USD" },
    commodities: { symbol: "GC%3DF", name: "GOLD" },
    indices: { symbol: "%5EGSPC", name: "SPX" }
  };
  const bench = benchmarks[state.assetClass];

  const symbolQuery = bench ? bench.symbol : (indexMap[state.marketPrefix] || "%5EGSPC");
  const displayName = bench ? bench.name : (state.marketPrefix === "NASDAQ" ? "NQ" : state.marketPrefix);

  marketBtn.textContent = `${displayName} (...)`;
  marketBtn.style.background = "";
  marketBtn.style.borderColor = "";
  marketBtn.style.color = "";

  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbolQuery}?interval=1d&range=1d`);
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    const meta = data.chart?.result?.[0]?.meta;
    
    if (meta) {
      const regularMarketPrice = meta.regularMarketPrice;
      const previousClose = meta.chartPreviousClose || meta.previousClose;
      const change = regularMarketPrice - previousClose;
      const percentChange = (change / previousClose) * 100;

      const sign = percentChange >= 0 ? "+" : "";
      if (percentChange >= 0) {
        marketBtn.className = "control-select mkt-status-btn mkt-positive";
        marketBtn.textContent = `${displayName} (${sign}${percentChange.toFixed(2)}%)`;
      } else {
        marketBtn.className = "control-select mkt-status-btn mkt-negative";
        marketBtn.textContent = `${displayName} (${percentChange.toFixed(2)}%)`;
      }
    } else {
      throw new Error("No meta data");
    }
  } catch (e) {
    if (symbolQuery === "OBX.OL") {
      try {
        const res2 = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/%5EOSEAX?interval=1d&range=1d`);
        if (res2.ok) {
           const data2 = await res2.json();
           const meta2 = data2.chart?.result?.[0]?.meta;
           if (meta2) {
              const pChange = ((meta2.regularMarketPrice - (meta2.chartPreviousClose || meta2.previousClose)) / (meta2.chartPreviousClose || meta2.previousClose)) * 100;
              const s = pChange >= 0 ? "+" : "";
              marketBtn.className = "control-select mkt-status-btn " + (pChange >= 0 ? "mkt-positive" : "mkt-negative");
              marketBtn.textContent = `${displayName} (${s}${pChange.toFixed(2)}%)`;
              return;
           }
        }
      } catch (err2) {}
    }
    marketBtn.className = "control-select mkt-status-btn mkt-positive";
    marketBtn.textContent = `${displayName} (0.00%)`;
  }
}

// Circuit breaker flag to prevent rate-limit spam
window.quotaExhausted = false;

function initApiKeyInput() {
  const modal = document.getElementById("stock-api-modal");
  const openBtn = document.getElementById("open-stock-api-btn");
  const closeBtn = document.getElementById("close-stock-api-btn");
  
  const keyInput = document.getElementById("twelve-data-key-input");
  const providerSelect = document.getElementById("api-provider-select");
  const saveBtn = document.getElementById("save-api-key-btn");
  const statusMsg = document.getElementById("key-status-msg");

  if (!keyInput || !saveBtn || !modal) return;

  // Sync UI to current state
  if (state.apiKey) {
    keyInput.value = state.apiKey;
    if (statusMsg) {
      statusMsg.textContent = "Active key stored securely";
      statusMsg.style.color = "#22ab94";
    }
  } else {
    keyInput.value = "";
    if (statusMsg) {
      statusMsg.textContent = "No API key stored";
      statusMsg.style.color = "#848e9c";
    }
  }

if (openBtn) {
    openBtn.addEventListener("click", () => {
      // PAYWALL CHECK: Restrict Stock API Key configuration to PRO users
      if (!state.isPro) {
        alert(state.lang === "no" 
          ? "🔒 Custom API keys and live WebSocket streaming require a PRO subscription." 
          : "🔒 Custom API keys and live WebSocket streaming require a PRO subscription.");
        
        if (typeof extpay !== "undefined" && extpay.openPaymentPage) {
          extpay.openPaymentPage();
        }
        return;
      }

     // Show modal for PRO users
    modal.classList.remove("hidden");
    
    const currentProvider = state.apiProvider || "twelvedata";
    if (providerSelect) providerSelect.value = currentProvider;
    
    const currentKey = state.apiKeys && state.apiKeys[currentProvider] ? state.apiKeys[currentProvider] : (state.apiKey || "");
    keyInput.value = currentKey;
    
    if (statusMsg) {
      statusMsg.textContent = currentKey ? "Active key stored securely" : "No API key stored";
      statusMsg.style.color = currentKey ? "#22ab94" : "#848e9c";
    }
    if (providerSelect && providerSelect.value === "ibkr") providerSelect.dispatchEvent(new Event("change"));
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  // IBKR helper box (setup guide link + connection test), created from JS so the HTML needs no change
  function syncIbkrHelper() {
    let box = document.getElementById("ibkr-helper-box");
    const isIbkr = providerSelect && providerSelect.value === "ibkr";
    if (!box) {
      box = document.createElement("div");
      box.id = "ibkr-helper-box";
      box.style.cssText = "font-size:10px;color:#848e9c;margin-bottom:10px;line-height:1.5;";
      box.innerHTML = '<a href="#" id="ibkr-guide-link" style="color:#2962ff;">Setup guide (Java, gateway, login)</a> &middot; <a href="#" id="ibkr-test-link" style="color:#2962ff;">Test connection</a> &middot; <a href="#" id="ibkr-reset-link" style="color:#2962ff;">Reset login</a><div id="ibkr-test-result" style="margin-top:3px;"></div><div style="margin-top:6px;">Tip: if the IBKR login hangs on the phone notification screen, close the gateway window, start it again and log in again. Make sure no other IBKR session (phone app, TWS, another gateway) is logged in with the same username.</div>';
      (statusMsg || keyInput).insertAdjacentElement("afterend", box);
      box.querySelector("#ibkr-guide-link").addEventListener("click", (e) => {
        e.preventDefault();
        const url = chrome.runtime.getURL("ibkr-setup.html");
        if (chrome.tabs && chrome.tabs.create) chrome.tabs.create({ url }); else window.open(url, "_blank");
      });
      box.querySelector("#ibkr-reset-link").addEventListener("click", async (e) => {
        e.preventDefault();
        const out = box.querySelector("#ibkr-test-result");
        const base = (keyInput.value || "").trim().replace(/\/+$/, "") || "https://localhost:5000";
        if (!base.startsWith("https://")) { out.style.color = "#848e9c"; out.textContent = "Reset login is only for the direct gateway address (https://)."; return; }
        out.style.color = "#848e9c"; out.textContent = "Ending the old session...";
        try { await fetch(base + "/v1/api/logout", { method: "POST", credentials: "include" }); } catch (err) {}
        if (typeof ibkrDirect !== "undefined") { ibkrDirect.primed = false; ibkrDirect.lastTickle = 0; }
        window.ibkrFailUntil = 0;
        if (chrome.tabs && chrome.tabs.create) chrome.tabs.create({ url: base }); else window.open(base, "_blank");
        out.textContent = "Old session ended. Log in again in the new tab. If it still hangs, close the gateway window and start it again.";
      });
      box.querySelector("#ibkr-test-link").addEventListener("click", async (e) => {
        e.preventDefault();
        const out = box.querySelector("#ibkr-test-result");
        let base = (keyInput.value || "").trim().replace(/\/+$/, "") || "https://localhost:5000";
        // Shows a message; if linkUrl is given it is added as a clickable link on its own line below the text
        const show = (color, text, linkUrl) => {
          out.style.color = color;
          out.textContent = text;
          if (!linkUrl) return;
          const line = document.createElement("div");
          line.style.marginTop = "4px";
          const a = document.createElement("a");
          a.href = linkUrl; a.textContent = linkUrl; a.target = "_blank"; a.rel = "noopener";
          a.style.cssText = "color:#6f9bff;text-decoration:underline;cursor:pointer;";
          a.addEventListener("click", (ev) => {
            ev.preventDefault();
            if (chrome.tabs && chrome.tabs.create) chrome.tabs.create({ url: linkUrl }); else window.open(linkUrl, "_blank");
          });
          line.appendChild(a);
          out.appendChild(line);
        };
        show("#848e9c", "Testing...");
        try {
          if (base.startsWith("https://")) {
            const r = await fetch(base + "/v1/api/tickle", { method: "POST", credentials: "include" });
            const t = r.headers.get("content-type") || "";
            if (r.status === 401 || !t.includes("application/json")) { show("#f23645", "Gateway answered (HTTP " + r.status + ") but the extension is not logged in. If the browser tab says Client login succeeds, Chrome is not sending the login cookie to the extension. Open this link and log in:", base); return; }
            const d = await r.json();
            const auth = d && d.iserver && d.iserver.authStatus;
            if (!auth || !auth.authenticated) { show("#f23645", "Gateway is running but the session is not authenticated" + (auth ? " (connected: " + auth.connected + ")" : "") + ". Open this link and log in again:", base); return; }
            show("#22ab94", "Connected and logged in.");
          } else {
            const r = await fetch(base + "/api/health");
            const d = await r.json();
            show(d.authenticated ? "#22ab94" : "#f23645", d.authenticated ? "Proxy connected and logged in." : "Proxy is running but the gateway is not logged in.");
          }
        } catch (err) {
          show("#f23645", /Failed to fetch|NetworkError/i.test(String(err.message)) ? "Cannot reach " + base + ". Is the gateway running? Open the setup guide." : err.message);
        }
      });
    }
    box.style.display = isIbkr ? "block" : "none";
  }

  if (providerSelect) {
    providerSelect.addEventListener("change", (e) => {
      const selectedProvider = e.target.value;
      const providerKey = state.apiKeys && state.apiKeys[selectedProvider] ? state.apiKeys[selectedProvider] : "";
      keyInput.value = providerKey;

      // Adjust UI label and input field type for IBKR Proxy URL vs API keys
      const keyLabel = document.getElementById("api-key-label");
      if (selectedProvider === 'ibkr') {
        if (keyLabel) keyLabel.textContent = "IBKR gateway address:";
        keyInput.type = "text";
        keyInput.placeholder = "https://localhost:5000";
      } else {
        if (keyLabel) keyLabel.textContent = "API Key:";
        keyInput.type = "password";
        keyInput.placeholder = "Enter API key...";
      }

      if (statusMsg) {
        statusMsg.textContent = providerKey ? "Active key stored securely" : "No API key stored";
        statusMsg.style.color = providerKey ? "#22ab94" : "#848e9c";
      }

      syncIbkrHelper();
    });
  }

  saveBtn.addEventListener("click", async () => {
  const newKey = keyInput.value.trim();
  const selectedProvider = providerSelect ? providerSelect.value : (state.apiProvider || "twelvedata");

  if (providerSelect) {
    state.apiProvider = selectedProvider;
  }

  // Ensure apiKeys dictionary exists
  if (!state.apiKeys) {
    state.apiKeys = { twelvedata: "", finnhub: "", eodhd: "" };
  }

  if (newKey) {
    state.apiKeys[selectedProvider] = newKey;
    state.apiKey = newKey; // Keep legacy fallback synced
    saveState();

    if (statusMsg) {
      statusMsg.textContent = "Saved! Connecting live stream...";
      statusMsg.style.color = "#22ab94";
    }

    // Re-trigger chart rendering with live stream if active
    const currentList = getCurrentStocks();
    const rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
    window.failedStreamKeys = new Map();
    connectLiveStream(rawTicker);

    setTimeout(() => modal.classList.add("hidden"), 800);
  } else {
    // EXPLICITLY PURGE KEY FROM STATE & STORAGE FOR THIS PROVIDER
    state.apiKeys[selectedProvider] = "";
    if (state.apiProvider === selectedProvider) {
      state.apiKey = "";
    }
    saveState();

    // Disconnect active socket if any
    if (liveStreamSocket) {
      liveStreamSocket.close();
      liveStreamSocket = null;
    }

    if (statusMsg) {
      statusMsg.textContent = "Key permanently cleared.";
      statusMsg.style.color = "#f7525f";
    }

    setTimeout(() => {
      keyInput.value = "";
      modal.classList.add("hidden");
    }, 800);
  }
});
}

function initUI() {
  const appEl = document.getElementById("app");
  if (appEl) appEl.className = state.theme;

 const toggleEl = document.getElementById("theme-toggle");
  if (toggleEl) {
    toggleEl.innerText = state.theme === "dark" ? "☀" : "🌙";
    toggleEl.style.color = state.theme === "dark" ? "#f59e0b" : "";
  }

  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = state.lang;

  const refreshSelect = document.getElementById("refresh-interval-select");
  if (refreshSelect) refreshSelect.value = state.refreshInterval;

  const exchangeSelect = document.getElementById("market-exchange-select");
  if (exchangeSelect) exchangeSelect.value = state.marketPrefix;

  const headerBar = document.querySelector(".chart-header-bar");
  if (headerBar) {
    headerBar.style.display = "flex";
    headerBar.style.flexDirection = "column";
    const controlsGroup = headerBar.querySelector(".chart-controls-group");
    const topRow = headerBar.querySelector(".chart-header-top-row");
    if (controlsGroup) controlsGroup.style.order = "1";
    if (topRow) topRow.style.order = "2";
  }

  const chartContainer = document.querySelector(".chart-container");
  const tvContainer = document.getElementById("tradingview-widget-container");
  const chartToggleBtn = document.getElementById("chart-toggle-btn");
  const fullscreenBtn = document.getElementById("chart-fullscreen-btn");
  const shrinkBtn = document.getElementById("chart-shrink-btn");
  const expandBtn = document.getElementById("chart-expand-btn");
  const resetBtn = document.getElementById("chart-reset-btn");

  function applyChartVisibility() {
    if (state.chartVisible) {
      if (tvContainer) tvContainer.style.display = "";
      if (chartContainer) chartContainer.style.height = `${state.chartHeight}px`;
      if (chartToggleBtn) chartToggleBtn.style.opacity = "1";
    } else {
      if (tvContainer) tvContainer.style.display = "none";
      if (chartContainer) chartContainer.style.height = "auto";
      if (chartToggleBtn) chartToggleBtn.style.opacity = "0.4";
    }
  }

  if (chartContainer) {
    applyChartVisibility();
  }

  if (chartToggleBtn) {
    chartToggleBtn.addEventListener("click", () => {
      state.chartVisible = !state.chartVisible;
      saveState();
      applyChartVisibility();
    });
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => {
      const currentList = getCurrentStocks();
      let rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      if (rawTicker.includes(":")) rawTicker = rawTicker.split(":")[1];
      
      let fullSymbol = rawTicker;
      if (state.marketPrefix === "SSE") fullSymbol = `SSE:${rawTicker}`;
      else if (state.marketPrefix === "EPA") fullSymbol = `EPA:${rawTicker}`;
      else if (state.marketPrefix === "AMS") fullSymbol = `AMS:${rawTicker}`;
      else if (state.marketPrefix === "EBR") fullSymbol = `EBR:${rawTicker}`;
      else if (state.marketPrefix === "ELI") fullSymbol = `ELI:${rawTicker}`;
      else if (state.marketPrefix === "OSE") fullSymbol = `OSL:${rawTicker}`;
      else if (state.marketPrefix === "NYSE") fullSymbol = rawTicker;
      else if (state.marketPrefix === "DJI") fullSymbol = rawTicker;
      else if (state.marketPrefix === "XETR") fullSymbol = `XETR:${rawTicker}`;
      else if (state.marketPrefix === "OMXSTO") fullSymbol = `OMXSTO:${rawTicker.replace("-", "_")}`;
      else if (state.marketPrefix === "OMXC") fullSymbol = `OMXCOP:${rawTicker.replace("-", "_")}`;
      else fullSymbol = rawTicker;

      const tvUrl = `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(fullSymbol)}`;
      window.open(tvUrl, "_blank");
    });
  }

  if (shrinkBtn && chartContainer) {
    shrinkBtn.addEventListener("click", () => {
      if (state.zoomStepCount <= 0) return;
      state.chartVisible = true;
      let currentHeight = state.chartHeight || 320;
      let newHeight = Math.max(320, Math.round(currentHeight / 1.2));
      state.chartHeight = newHeight;
      if (state.zoomStepCount > 0) state.zoomStepCount--;
      saveState();
      applyChartVisibility();
    });
  }

  if (expandBtn && chartContainer) {
    expandBtn.addEventListener("click", () => {
      if (state.zoomStepCount >= 3) return;
      state.chartVisible = true;
      let currentHeight = state.chartHeight || 320;
      let newHeight = Math.min(800, Math.round(currentHeight * 1.2)); 
      state.chartHeight = newHeight;
      state.zoomStepCount++;
      saveState();
      applyChartVisibility();
    });
  }

  if (resetBtn && chartContainer) {
    resetBtn.addEventListener("click", () => {
      state.chartVisible = true;
      state.chartHeight = 320;
      state.zoomStepCount = 0;
      document.body.style.width = "100%";
      saveState();
      applyChartVisibility();
    });
  }

  const tabNewsBtn = document.getElementById("tab-news-btn");
  const tabFinancialsBtn = document.getElementById("tab-financials-btn");
  const tabEarningsBtn = document.getElementById("tab-earnings-btn");
  const tabInsidersBtn = document.getElementById("tab-insiders-btn");
  const tabHoldingsBtn = document.getElementById("tab-holdings-btn");
  const tabGainersBtn = document.getElementById("tab-gainers-btn");

  const newsPane = document.getElementById("news-content-pane");
  const financialsPane = document.getElementById("financials-content-pane");
  const earningsPane = document.getElementById("earnings-content-pane");
  const insidersPane = document.getElementById("insiders-content-pane");
  const holdingsPane = document.getElementById("holdings-content-pane");
  const marketsPane = document.getElementById("markets-content-pane");
  const gainersPane = document.getElementById("gainers-content-pane");

  function hideAllPanes() {
    if (tabNewsBtn) tabNewsBtn.classList.remove("active");
    if (tabFinancialsBtn) tabFinancialsBtn.classList.remove("active");
    if (tabEarningsBtn) tabEarningsBtn.classList.remove("active");
    if (tabInsidersBtn) tabInsidersBtn.classList.remove("active");
    if (tabHoldingsBtn) tabHoldingsBtn.classList.remove("active");
    if (tabGainersBtn) tabGainersBtn.classList.remove("active");

    if (newsPane) newsPane.classList.add("hidden");
    if (financialsPane) financialsPane.classList.add("hidden");
    if (earningsPane) earningsPane.classList.add("hidden");
    if (insidersPane) insidersPane.classList.add("hidden");
    if (holdingsPane) holdingsPane.classList.add("hidden");
    if (marketsPane) marketsPane.classList.add("hidden");
    if (gainersPane) gainersPane.classList.add("hidden");
  }

  if (tabNewsBtn && newsPane) {
    tabNewsBtn.addEventListener("click", () => {
      hideAllPanes();
      tabNewsBtn.classList.add("active");
      newsPane.classList.remove("hidden");
    });
  }

  if (tabFinancialsBtn && financialsPane) {
    tabFinancialsBtn.addEventListener("click", () => {
      hideAllPanes();
      tabFinancialsBtn.classList.add("active");
      financialsPane.classList.remove("hidden");
      renderTradingViewFinancials();
    });
  }

  if (tabEarningsBtn && earningsPane) {
    tabEarningsBtn.addEventListener("click", () => {
      hideAllPanes();
      tabEarningsBtn.classList.add("active");
      earningsPane.classList.remove("hidden");
      const currentList = getCurrentStocks();
      const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      fetchAndRenderEarnings(selectedTicker);
    });
  }

  if (tabInsidersBtn && insidersPane) {
    tabInsidersBtn.addEventListener("click", () => {
      hideAllPanes();
      tabInsidersBtn.classList.add("active");
      insidersPane.classList.remove("hidden");
      const currentList = getCurrentStocks();
      const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      fetchAndRenderInsiders(selectedTicker);
    });
  }

  if (tabHoldingsBtn && holdingsPane) {
    tabHoldingsBtn.addEventListener("click", () => {
      hideAllPanes();
      tabHoldingsBtn.classList.add("active");
      holdingsPane.classList.remove("hidden");
      const currentList = getCurrentStocks();
      const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      fetchAndRenderHoldings(selectedTicker);
    });
  }

  if (tabGainersBtn && gainersPane) {
    tabGainersBtn.addEventListener("click", () => {
      hideAllPanes();
      tabGainersBtn.classList.add("active");
      gainersPane.classList.remove("hidden");
      renderTradingViewGainers();
    });
  }

  const manualRefresh = document.getElementById("manual-refresh-btn");
  if (manualRefresh) {
    manualRefresh.addEventListener("click", () => {
      manualRefresh.classList.add("spinning");
      Promise.all([fetchAndRenderNews(), checkMarketStatus()]).finally(() => {
        setTimeout(() => manualRefresh.classList.remove("spinning"), 500);
      });
    });
  }

  const normalBtn = document.getElementById("normal-view-btn");
  const advancedBtn = document.getElementById("advanced-view-btn");
  const tfContainer = document.getElementById("timeframe-buttons-container");

  let combinedViewBtn = document.getElementById("combined-view-mode-btn");
  if (!combinedViewBtn && advancedBtn) {
    combinedViewBtn = document.createElement("button");
    combinedViewBtn.id = "combined-view-mode-btn";
    combinedViewBtn.className = "tf-btn active";
    combinedViewBtn.style.fontWeight = "bold";
    advancedBtn.parentNode.insertBefore(combinedViewBtn, advancedBtn);
    if (normalBtn) normalBtn.style.display = "none";
    if (advancedBtn) advancedBtn.style.display = "none";
  }

  // Add this block to power the new reset button
  const lwResetBtn = document.getElementById("lw-reset-btn");
  if (lwResetBtn) {
    lwResetBtn.addEventListener("click", () => {
      if (activeChartInstance) {
        activeChartInstance.timeScale().fitContent();
      }
    });
  }

  function updateViewModeUI() {
    if (tfContainer) tfContainer.style.display = "flex";

    if (combinedViewBtn) {
      combinedViewBtn.textContent = state.chartViewMode === "season" ? "ADV" : "STD";
      combinedViewBtn.title = state.chartViewMode === "season" ? "Advanced View Active" : "Standard View Active";
      combinedViewBtn.className = state.chartViewMode === "season" ? "tf-btn active" : "tf-btn";
    }

    const restrictedExchanges = ["SSE", "XETR"];
    const isRestricted = restrictedExchanges.includes(state.marketPrefix);

    document.querySelectorAll(".tf-btn").forEach(btn => {
      if (btn.dataset.tf) {
        if (isRestricted && (btn.dataset.tf === "1D" || btn.dataset.tf === "1M" || btn.dataset.tf === "3M")) {
          btn.style.display = "none";
        } else {
          btn.style.display = "";
        }
      }
    });
  }

  if (combinedViewBtn) {
    combinedViewBtn.addEventListener("click", () => {
      state.chartViewMode = state.chartViewMode === "season" ? "chart" : "season";
      saveState();
      updateViewModeUI();
      renderTradingViewChart();
    });
  }

 document.querySelectorAll(".tf-btn:not(#combined-view-mode-btn):not(#normal-view-btn):not(#advanced-view-btn):not(#chart-shrink-btn):not(#chart-reset-btn):not(#chart-toggle-btn):not(#chart-expand-btn):not(#chart-fullscreen-btn):not(#lw-reset-btn)").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tf === state.chartTimeframe);
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".tf-btn:not(#combined-view-mode-btn):not(#normal-view-btn):not(#advanced-view-btn):not(#chart-shrink-btn):not(#chart-reset-btn):not(#chart-toggle-btn):not(#chart-expand-btn):not(#chart-fullscreen-btn):not(#lw-reset-btn)").forEach(b => b.classList.remove("active"));
      e.currentTarget.classList.add("active");
      
      state.chartTimeframe = e.currentTarget.dataset.tf;
      saveState();
      renderTradingViewChart();
    });
  });

  updateViewModeUI();

  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      state.lang = e.target.value;
      saveState();
      translateStaticUI();
      renderCustomApiList();
      fetchAndRenderNews();
      updateWidgetsTheme();
      renderTradingViewChart();
      renderTradingViewFinancials();
      renderTradingViewMarkets();
      renderTradingViewGainers();
      updateActiveStockPrice();
      createTipUI();

      const currentList = getCurrentStocks();
      const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      if (earningsPane && !earningsPane.classList.contains("hidden")) {
        fetchAndRenderEarnings(selectedTicker);
      }
      if (insidersPane && !insidersPane.classList.contains("hidden")) {
        fetchAndRenderInsiders(selectedTicker);
      }
      if (holdingsPane && !holdingsPane.classList.contains("hidden")) {
        fetchAndRenderHoldings(selectedTicker);
      }
    });
  }

const assetClassSelect = document.getElementById("asset-class-select");

  // 1. Set initial visibility when the extension opens
  if (exchangeSelect && assetClassSelect) {
    if (state.assetClass) assetClassSelect.value = state.assetClass;
    const isStock = assetClassSelect.value === "stocks";
    const isCrypto = assetClassSelect.value === "crypto";
    
    if (exchangeSelect) exchangeSelect.style.display = isStock ? "inline-block" : "none";
    
    ["tab-financials-btn", "tab-earnings-btn", "tab-insiders-btn", "tab-holdings-btn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = isStock ? "inline-block" : "none";
    });
    
    const screenerBtn = document.getElementById("screener-btn");
    if (screenerBtn) screenerBtn.style.display = (isStock || isCrypto) ? "flex" : "none";
    
    const gainersBtn = document.getElementById("tab-gainers-btn");
    if (gainersBtn) gainersBtn.style.display = "flex"; // Movers always visible
  }

  // 2. Listen for changes on the Asset Class dropdown
  if (assetClassSelect) {
    assetClassSelect.addEventListener("change", (e) => {
      state.assetClass = e.target.value;
      state.activeTickerIndex = 0; 
      
      const isStock = state.assetClass === "stocks";
      const isCrypto = state.assetClass === "crypto";
      
      if (exchangeSelect) {
        exchangeSelect.style.display = isStock ? "inline-block" : "none";
      }
      
      // Hide the stock-only tabs
      ["tab-financials-btn", "tab-earnings-btn", "tab-insiders-btn", "tab-holdings-btn"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = isStock ? "inline-block" : "none";
      });

      // Show Screener for Stocks & Crypto, hide for others
      const screenerBtn = document.getElementById("screener-btn");
      if (screenerBtn) screenerBtn.style.display = (isStock || isCrypto) ? "flex" : "none";

      // Movers always visible
      const gainersBtn = document.getElementById("tab-gainers-btn");
      if (gainersBtn) gainersBtn.style.display = "flex";

      // Snap back to News if switching away from stocks
      if (!isStock) {
        const newsBtn = document.getElementById("tab-news-btn");
        if (newsBtn) newsBtn.click();
      }

      saveState();
      checkMarketStatus();
      renderTickerBar();
      renderTradingViewChart();
      updateActiveStockPrice();
      fetchAndRenderNews();
    });
  }
  if (exchangeSelect) {
    exchangeSelect.addEventListener("change", (e) => {
      state.marketPrefix = e.target.value;
      state.activeTickerIndex = 0;
      state.stockTip = { symbol: "--", score: 0 };
      
      state.chartTimeframe = "1Y"; 
      
      const restrictedExchanges = ["SSE", "XETR"];
      
      if (restrictedExchanges.includes(state.marketPrefix)) {
        state.chartViewMode = "season";
      }

      document.querySelectorAll(".tf-btn[data-tf]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tf === state.chartTimeframe);
      });

      renderStockTipCard();
      saveState();
      updateMarketsTabVisibility();
      updateViewModeUI();
      renderTickerBar();
      renderTradingViewChart();
      renderTradingViewFinancials();
      renderTradingViewMarkets();
      renderTradingViewGainers();
      updateActiveStockPrice();
      renderActiveTickerNews();
      fetchAndRenderNews();
      checkMarketStatus();
      checkTipAvailability();
      createTipUI();

      const currentList = getCurrentStocks();
      const firstTicker = currentList[0] || "MSFT";

      if (earningsPane && !earningsPane.classList.contains("hidden")) {
        fetchAndRenderEarnings(firstTicker);
      }
      if (insidersPane && !insidersPane.classList.contains("hidden")) {
        fetchAndRenderInsiders(firstTicker);
      }
      if (holdingsPane && !holdingsPane.classList.contains("hidden")) {
        fetchAndRenderHoldings(firstTicker);
      }
    });
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      themeToggle.innerText = state.theme === "dark" ? "☀" : "🌙";
      if (appEl) appEl.className = state.theme;
      saveState();
      renderTradingViewChart();
      renderTradingViewFinancials();
      renderTradingViewMarkets();
      renderTradingViewGainers();
      updateWidgetsTheme();
    });
  }

  const refreshInterval = document.getElementById("refresh-interval-select");
  if (refreshInterval) {
    refreshInterval.addEventListener("change", (e) => {
      state.refreshInterval = parseInt(e.target.value, 10);
      saveState();
      setupAutoRefresh();
    });
  }

  const modalDelete = document.getElementById("modal-delete-btn");
  if (modalDelete) modalDelete.addEventListener("click", deleteModalTicker);

  const modalCancel = document.getElementById("modal-cancel-btn");
  if (modalCancel) modalCancel.addEventListener("click", closeModal);

  const modalSave = document.getElementById("modal-save-btn");
  if (modalSave) modalSave.addEventListener("click", saveModalTicker);

  const editInput = document.getElementById("edit-modal-input");
  if (editInput) {
    editInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveModalTicker();
      if (e.key === "Escape") closeModal();
    });
  }

  const addApi = document.getElementById("add-api-btn");
  if (addApi) addApi.addEventListener("click", openApiModal);

  const apiCancel = document.getElementById("api-modal-cancel-btn");
  if (apiCancel) apiCancel.addEventListener("click", closeApiModal);

  const apiSave = document.getElementById("api-modal-save-btn");
  if (apiSave) apiSave.addEventListener("click", saveCustomApi);

  const marketBtn = document.getElementById("market-data-btn");
  const marketModal = document.getElementById("market-modal");
  const marketCloseBtn = document.getElementById("market-modal-close");

  if (marketBtn && marketModal) {
    marketBtn.addEventListener("click", () => {
      updateWidgetsTheme();
      marketModal.classList.remove("hidden");
    });
  }

  if (marketCloseBtn && marketModal) {
    marketCloseBtn.addEventListener("click", () => {
      marketModal.classList.add("hidden");
    });
  }

  if (marketModal) {
    marketModal.addEventListener("click", (e) => {
      if (e.target === marketModal) {
        marketModal.classList.add("hidden");
      }
    });
  }

const screenerBtn = document.getElementById("screener-btn");
  if (screenerBtn) {
    screenerBtn.addEventListener("click", () => {
      if (state.assetClass === "crypto") {
        window.open("https://www.tradingview.com/crypto-coins-screener/", "_blank");
      } else if (state.assetClass === "stocks") {
        
        // Route to specific regional screeners based on the active market
        switch (state.marketPrefix) {
          case "OSE":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "OMXSTO":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "OMXC":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "EPA":
          case "AMS":
          case "EBR":
          case "ELI":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "XETR":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "SSE":
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
          case "NASDAQ":
          case "NYSE":
          case "DJI":
          default:
            window.open("https://www.tradingview.com/screener/", "_blank");
            break;
        }
      } else {
        // Fallback for other asset classes just in case
        window.open("https://www.tradingview.com/screener/", "_blank");
      }
    });
  }

  const bannerBtn = document.getElementById("compact-banner-btn");
  if (bannerBtn) {
    bannerBtn.addEventListener("click", async () => {
      if (!state.isPro && extpay) {
        try {
          const user = await extpay.getUser();
          if (user && user.paid) {
            state.isPro = true;
            saveState();
            updateBannerStatus();
            renderCustomApiList();
            renderTickerBar();
            fetchAndRenderNews();
            return;
          }
        } catch (e) {}
        if (extpay.openPaymentPage) {
          extpay.openPaymentPage();
        }
      }
    });
  }

  translateStaticUI();
  createTipUI();
}

function createTipUI() {
  const tipCard = document.querySelector(".stock-tip-card");
  if (!tipCard) return;

  const existingContainer = document.getElementById("tip-quick-controls-container");
  if (existingContainer) existingContainer.remove();

  tipCard.style.display = "flex";
  tipCard.style.alignItems = "center";

  if (!document.getElementById("tips-dynamic-css")) {
    const style = document.createElement("style");
    style.id = "tips-dynamic-css";
    style.innerHTML = `
      .tip-controls-wrapper { position: relative; margin-left: auto; display: flex; align-items: center; gap: 4px; }
      .tip-quick-btn { background: transparent; border: 1px dashed #848e9c; color: #848e9c; font-size: 11px; padding: 4px 6px; border-radius: 4px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
      .tip-quick-btn:hover { border-color: #2962ff; color: #2962ff; }
      .tip-dropbtn { background: transparent; border: 1px dashed #848e9c; color: #848e9c; font-size: 11px; padding: 4px 8px; border-radius: 4px; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
      .tip-dropbtn:hover { border-color: #2962ff; color: #2962ff; }
      .tip-dropdown-content { display: none; position: absolute; right: 0; bottom: 100%; margin-bottom: 6px; background-color: #131722; min-width: 220px; box-shadow: 0px -4px 12px rgba(0,0,0,0.5); z-index: 1000; border: 1px solid #2a2e39; border-radius: 4px; overflow: hidden; }
      .light .tip-dropdown-content { background-color: #ffffff; border-color: #e0e3eb; box-shadow: 0px -4px 12px rgba(0,0,0,0.15); }
      .tip-dropdown-content a { color: #d1d4dc; padding: 10px 12px; text-decoration: none; display: block; font-size: 11px; border-bottom: 1px solid #2a2e39; cursor: pointer; transition: background 0.2s; }
      .light .tip-dropdown-content a { color: #131722; border-bottom: 1px solid #e0e3eb; }
      .tip-dropdown-content a:last-child { border-bottom: none; }
      .tip-dropdown-content a:hover { background-color: #2a2e39; color: #ffffff; }
      .light .tip-dropdown-content a:hover { background-color: #f8f9fa; color: #2962ff; }
      .tip-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.6); display: flex; align-items: center; justify-content: center; z-index: 9999; opacity: 0; visibility: hidden; transition: opacity 0.2s; }
      .tip-modal-overlay.active { opacity: 1; visibility: visible; }
      .tip-modal { background: #181c25; border: 1px solid #2a2e39; border-radius: 6px; width: 280px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.5); color: #d1d4dc; }
      .light .tip-modal { background: #ffffff; border-color: #e0e3eb; color: #131722; }
    `;
    document.head.appendChild(style);
  }

  const tDict = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;

  const wrapper = document.createElement("div");
  wrapper.id = "tip-quick-controls-container";
  wrapper.className = "tip-controls-wrapper";

  const hideBtn = document.createElement("button");
  hideBtn.className = "tip-quick-btn";
  hideBtn.innerHTML = "👁️";
  hideBtn.title = state.lang === "no" ? "Skjul/Vis graf" : "Hide/Show Chart";
  hideBtn.addEventListener("click", () => {
    const chartToggleBtn = document.getElementById("chart-toggle-btn");
    if (chartToggleBtn) {
      chartToggleBtn.click();
    } else {
      state.chartVisible = !state.chartVisible;
      saveState();
      const tvContainer = document.getElementById("tradingview-widget-container");
      if (tvContainer) tvContainer.style.display = state.chartVisible ? "" : "none";
    }
  });

  const refreshBtn = document.createElement("button");
  refreshBtn.className = "tip-quick-btn";
  refreshBtn.innerHTML = "🔄";
  refreshBtn.title = tDict.refreshBtnTitle || "Manual Refresh";
  refreshBtn.addEventListener("click", () => {
    refreshBtn.style.transform = "rotate(360deg)";
    refreshBtn.style.transition = "transform 0.5s";
    Promise.all([fetchAndRenderNews(), checkMarketStatus()]).finally(() => {
      setTimeout(() => {
        refreshBtn.style.transform = "none";
        refreshBtn.style.transition = "none";
      }, 500);
    });
  });

  // Momentum Scan: include small companies (off by default, higher risk). Sits at the far left of the tip card
  document.getElementById("tip-small-cap-btn")?.remove();
  const smallCapBtn = document.createElement("button");
  smallCapBtn.id = "tip-small-cap-btn";
  smallCapBtn.className = "tip-quick-btn";
  smallCapBtn.style.flexShrink = "0";
  smallCapBtn.textContent = "S";
  const paintSmallCapBtn = () => {
    const on = !!state.includeSmallCaps;
    smallCapBtn.style.borderStyle = on ? "solid" : "dashed";
    smallCapBtn.style.borderColor = on ? "#f0b90b" : "";
    smallCapBtn.style.color = on ? "#f0b90b" : "";
    const labels = tDict.smallCapsToggle || TICKERPULSE_I18N.en.smallCapsToggle;
    smallCapBtn.title = on ? labels.on : labels.off;
  };
  paintSmallCapBtn();
  smallCapBtn.addEventListener("click", () => {
    state.includeSmallCaps = !state.includeSmallCaps;
    saveState();
    paintSmallCapBtn();
    fetchAndRenderNews();
  });

  const dropdown = document.createElement("div");
  dropdown.className = "tip-dropdown";

  const dropBtn = document.createElement("button");
  dropBtn.className = "tip-dropbtn";
  dropBtn.innerHTML = tDict.tipsMenuBtn || "💡 Tips ▾";
  
  const dropContent = document.createElement("div");
  dropContent.className = "tip-dropdown-content";

  let modalOverlay = document.getElementById("tip-modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.id = "tip-modal-overlay";
    modalOverlay.className = "tip-modal-overlay";
    
    const modalBox = document.createElement("div");
    modalBox.className = "tip-modal";

    modalBox.innerHTML = `
      <div id="tip-modal-title" style="font-size: 14px; font-weight: bold; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;"></div>
      <div id="tip-modal-desc" style="font-size: 12px; line-height: 1.5; margin-bottom: 12px; color: #848e9c; white-space: pre-wrap;"></div>
      <a id="tip-modal-video" href="#" target="_blank" style="display: block; margin-bottom: 16px; font-size: 11px; color: #2962ff; text-decoration: none; font-weight: bold;"></a>
      <button id="tip-modal-close" style="width: 100%; padding: 8px; background: #2962ff; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;"></button>
    `;
    
    modalOverlay.appendChild(modalBox);
    document.body.appendChild(modalOverlay);

    document.getElementById("tip-modal-close").addEventListener("click", () => {
      modalOverlay.classList.remove("active");
    });
  }

  document.getElementById("tip-modal-close").textContent = tDict.closeModal || "Close";

  tDict.tipsData.forEach(tip => {
    const item = document.createElement("a");
    item.textContent = tip.title;

    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("tip-modal-title").innerHTML = `💡 ${tip.title}`;
      document.getElementById("tip-modal-desc").textContent = tip.desc;
      
      const vidBtn = document.getElementById("tip-modal-video");
      vidBtn.href = tip.video || "#";
      vidBtn.textContent = tDict.watchVideo || "🎥 Watch Video Tutorial ↗";
      vidBtn.style.display = tip.video ? "block" : "none";
      
      modalOverlay.classList.add("active");
      dropContent.style.display = "none";
    });
    dropContent.appendChild(item);
  });

  dropBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isVisible = dropContent.style.display === "block";
    document.querySelectorAll(".tip-dropdown-content").forEach(el => el.style.display = "none");
    dropContent.style.display = isVisible ? "none" : "block";
  });

  document.addEventListener("click", () => {
    dropContent.style.display = "none";
  });

  dropdown.appendChild(dropBtn);
  dropdown.appendChild(dropContent);

  wrapper.appendChild(hideBtn);
  wrapper.appendChild(refreshBtn);
  wrapper.appendChild(dropdown);
  tipCard.prepend(smallCapBtn);
  tipCard.appendChild(wrapper);
}

async function fetchAndRenderEarnings(ticker) {
  const container = document.getElementById("earnings-list-container");
  if (!container) return;

  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const staticTitleEl = document.getElementById("earnings-static-title");
  if (staticTitleEl) {
    staticTitleEl.innerText = state.lang === "no" ? "Inntjening, Kontantstrøm & Resultat" : "Earnings, Cash Flow & Financials";
  }

  let rawTicker = ticker;
  if (rawTicker.includes(":")) rawTicker = rawTicker.split(":")[1];

  let yahooSym = ticker;
  if (state.marketPrefix === "SSE") yahooSym += ".SS";
  else if (state.marketPrefix === "EPA") yahooSym += ".PA";
  else if (state.marketPrefix === "AMS") yahooSym += ".AS";
  else if (state.marketPrefix === "EBR") yahooSym += ".BR";
  else if (state.marketPrefix === "ELI") yahooSym += ".LS";
  else if (state.marketPrefix === "OSE") yahooSym += ".OL";
  else if (state.marketPrefix === "XETR") yahooSym += ".DE";
  else if (state.marketPrefix === "OMXSTO") yahooSym += ".ST";
  else if (state.marketPrefix === "OMXC") yahooSym += ".CO";

  container.innerHTML = "";
  const card = document.createElement("div");
  card.className = "earnings-card";
  card.style.cssText = "display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 100%; box-sizing: border-box;";

  const controlsWrapper = document.createElement("div");
  controlsWrapper.style.cssText = "display: flex; flex-direction: column; gap: 6px; width: 100%;";

  const metricRow = document.createElement("div");
  metricRow.style.cssText = "display: flex; gap: 4px; width: 100%; align-items: center;";

  const btnNetIncome = document.createElement("button");
  btnNetIncome.className = "tf-btn active";
  btnNetIncome.textContent = state.lang === "no" ? "Nettoresultat" : "Net Income";

  const btnOCF = document.createElement("button");
  btnOCF.className = "tf-btn";
  btnOCF.textContent = state.lang === "no" ? "Operasjonell K.S." : "Operating CF";

  const btnFCF = document.createElement("button");
  btnFCF.className = "tf-btn";
  btnFCF.textContent = state.lang === "no" ? "Fri Kontantstrøm" : "Free Cash Flow";

  metricRow.appendChild(btnNetIncome);
  metricRow.appendChild(btnOCF);
  metricRow.appendChild(btnFCF);
  controlsWrapper.appendChild(metricRow);

  const periodRow = document.createElement("div");
  periodRow.style.cssText = "display: flex; gap: 4px; width: 100%; align-items: center;";

  const btnQuarterly = document.createElement("button");
  btnQuarterly.className = "tf-btn active";
  btnQuarterly.textContent = state.lang === "no" ? "Kvartalsvis" : "Quarterly";

  const btnAnnual = document.createElement("button");
  btnAnnual.className = "tf-btn";
  btnAnnual.textContent = state.lang === "no" ? "Årlig" : "Annual";

  periodRow.appendChild(btnQuarterly);
  periodRow.appendChild(btnAnnual);
  controlsWrapper.appendChild(periodRow);

  card.appendChild(controlsWrapper);

  const desc = document.createElement("div");
  desc.style.cssText = "font-size: 11px; color: #848e9c;";
  desc.textContent = state.lang === "no" ? "Nettoresultat (Kvartalsvis) – Siste 4 kvartaler:" : "Net Income (Quarterly) – Last 4 Quarters:";
  card.appendChild(desc);

  const chartPlaceholder = document.createElement("div");
  chartPlaceholder.style.cssText = "width: 100%; height: 160px; background: " + (state.theme === "light" ? "#f8f9fa" : "#181c25") + "; border: 1px solid " + (state.theme === "light" ? "#e0e3eb" : "#2a2e39") + "; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #848e9c;";
  chartPlaceholder.textContent = state.lang === "no" ? "Henter finans- og kontantstrømdata..." : "Loading financial and cash flow data...";
  card.appendChild(chartPlaceholder);

  const analysisLink = document.createElement("a");
  analysisLink.href = `https://finance.yahoo.com/quote/${encodeURIComponent(yahooSym)}/financials/`;
  analysisLink.target = "_blank";
  analysisLink.className = "report-analyst-link";
  analysisLink.textContent = `${t.earningsLink || "View analysis on Yahoo Finance ↗"} (${ticker})`;
  card.appendChild(analysisLink);

  container.appendChild(card);

  try {
    let crumb = "";
    let url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooSym)}?modules=earnings`;
    let res = await fetch(url);
    
    if (!res.ok) {
      const crumbRes = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb').catch(() => {});
      if (crumbRes && crumbRes.ok) {
        crumb = await crumbRes.text();
        url += `&crumb=${encodeURIComponent(crumb)}`;
        res = await fetch(url);
      }
    }

    const data = res.ok ? await res.json() : {};
    const resultObj = data.quoteSummary?.result?.[0] || {};
    
    const financialsChart = resultObj.earnings?.financialsChart || {};
    const quarterlyNetIncome = financialsChart.quarterly || [];
    const yearlyNetIncome = financialsChart.yearly || [];

    const formattedYearlyNet = yearlyNetIncome.map(item => ({
      date: String(item.date),
      val: item.earnings?.raw || 0,
      fmt: item.earnings?.fmt || formatVal(item.earnings?.raw || 0)
    }));

    const formattedQuarterlyNet = quarterlyNetIncome.map(item => ({
      date: String(item.date),
      val: item.earnings?.raw || 0,
      fmt: item.earnings?.fmt || formatVal(item.earnings?.raw || 0)
    }));

    let formattedQuarterlyOCF = [];
    let formattedQuarterlyFCF = [];
    let formattedYearlyOCF = [];
    let formattedYearlyFCF = [];

    try {
      let tsUrl = `https://query1.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/${encodeURIComponent(yahooSym)}?symbol=${encodeURIComponent(yahooSym)}&type=annualOperatingCashFlow,quarterlyOperatingCashFlow,annualFreeCashFlow,quarterlyFreeCashFlow&period1=1420070400&period2=1999999999`;
      
      if (crumb) {
        tsUrl += `&crumb=${encodeURIComponent(crumb)}`;
      }

      const tsRes = await fetch(tsUrl);
      if (tsRes.ok) {
        const tsData = await tsRes.json();
        const results = tsData.timeseries?.result || [];
        
        const getTsValues = (type) => {
          const series = results.find(r => r.meta?.type?.includes(type));
          if (!series || !series[type]) return [];
          return series[type].map(item => ({
            date: item.asOfDate || "",
            val: item.reportedValue?.raw || 0,
            fmt: item.reportedValue?.fmt || formatVal(item.reportedValue?.raw || 0)
          })).slice(-4);
        };

        formattedYearlyOCF = getTsValues("annualOperatingCashFlow");
        formattedQuarterlyOCF = getTsValues("quarterlyOperatingCashFlow");
        formattedYearlyFCF = getTsValues("annualFreeCashFlow");
        formattedQuarterlyFCF = getTsValues("quarterlyFreeCashFlow");
      }
    } catch (e) {
      console.warn("Yahoo TimeSeries Fetch Error:", e);
    }

    let currentMetric = "netIncome"; 
    let currentPeriod = "quarterly"; 

    function getCurrentDataset() {
      if (currentMetric === "netIncome") {
        return currentPeriod === "quarterly" ? formattedQuarterlyNet : formattedYearlyNet;
      } else if (currentMetric === "ocf") {
        return currentPeriod === "quarterly" ? formattedQuarterlyOCF : formattedYearlyOCF;
      } else {
        return currentPeriod === "quarterly" ? formattedQuarterlyFCF : formattedYearlyFCF;
      }
    }

    function updateUIControls() {
      btnQuarterly.textContent = state.lang === "no" ? "Kvartalsvis" : "Quarterly";

      let hasAnnualData = true;
      if (currentMetric === "ocf") {
        hasAnnualData = formattedYearlyOCF && formattedYearlyOCF.length > 0;
      } else if (currentMetric === "fcf") {
        hasAnnualData = formattedYearlyFCF && formattedYearlyFCF.length > 0;
      } else if (currentMetric === "netIncome") {
        hasAnnualData = formattedYearlyNet && formattedYearlyNet.length > 0;
      }

      if (!hasAnnualData) {
        btnAnnual.style.display = "none";
        if (currentPeriod === "annual") {
          currentPeriod = "quarterly";
          btnQuarterly.classList.add("active");
          btnAnnual.classList.remove("active");
        }
      } else {
        btnAnnual.style.display = "inline-block";
      }

      let metricName = state.lang === "no" ? "Nettoresultat" : "Net Income";
      if (currentMetric === "ocf") metricName = state.lang === "no" ? "Operasjonell Kontantstrøm" : "Operating Cash Flow";
      if (currentMetric === "fcf") metricName = state.lang === "no" ? "Fri Kontantstrøm" : "Free Cash Flow";

      let periodName = "";
      if (currentPeriod === "annual") {
        periodName = state.lang === "no" ? "(Årlig) – Siste 4 år:" : "(Annual) – Last 4 Years:";
      } else {
        periodName = state.lang === "no" ? "(Kvartalsvis) – Siste 4 kvartaler:" : "(Quarterly) – Last 4 Quarters:";
      }
      desc.textContent = `${metricName} ${periodName}`;
    }

    function renderChart(financials) {
      if (!financials || financials.length === 0) {
        chartPlaceholder.innerHTML = `<span style="color:#f7525f;">${state.lang === "no" ? "Ingen data tilgjengelig for denne visningen." : "No data available for this view."}</span>`;
        return;
      }

      chartPlaceholder.innerHTML = "";
      chartPlaceholder.style.display = "block";
      chartPlaceholder.style.padding = "10px";
      chartPlaceholder.style.height = "auto";

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "140");
      svg.setAttribute("viewBox", "0 0 300 140");
      svg.style.overflow = "visible";

      const points = financials.map(f => ({
        date: String(f.date),
        val: f.val || 0,
        fmt: f.fmt || "0"
      }));

      const vals = points.map(p => p.val);
      const minVal = Math.min(...vals, 0); 
      const maxVal = Math.max(...vals);
      const range = (maxVal - minVal) || 1;
      
      const isGaining = points[points.length - 1].val >= points[0].val;
      const lineColor = isGaining ? "#22ab94" : "#f7525f"; 

      const chartW = 280;
      const chartH = 80;
      const startX = 10;
      const startY = 30;

      if (minVal < 0) {
         const zeroY = startY + chartH - ((0 - minVal) / range) * chartH;
         const zLine = document.createElementNS(svgNS, "line");
         zLine.setAttribute("x1", startX);
         zLine.setAttribute("y1", zeroY);
         zLine.setAttribute("x2", startX + chartW);
         zLine.setAttribute("y2", zeroY);
         zLine.setAttribute("stroke", state.theme === "light" ? "#e0e3eb" : "#363c4e");
         zLine.setAttribute("stroke-width", "1");
         zLine.setAttribute("stroke-dasharray", "4,4");
         svg.appendChild(zLine);
      }

      let pathD = "";
      const stepX = chartW / Math.max(points.length - 1, 1);

      points.forEach((p, idx) => {
        const x = startX + (idx * stepX);
        const y = startY + chartH - ((p.val - minVal) / range) * chartH;
        
        if (idx === 0) pathD += `M ${x} ${y} `;
        else pathD += `L ${x} ${y} `;

        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", "4");
        circle.setAttribute("fill", lineColor);
        circle.setAttribute("stroke", state.theme === "light" ? "#ffffff" : "#131722");
        circle.setAttribute("stroke-width", "2");
        svg.appendChild(circle);

        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", x);
        text.setAttribute("y", y - 10);
        text.setAttribute("text-anchor", idx === 0 ? "start" : (idx === points.length - 1 ? "end" : "middle"));
        text.setAttribute("fill", state.theme === "light" ? "#131722" : "#d1d4dc");
        text.setAttribute("font-size", "10");
        text.setAttribute("font-weight", "bold");
        text.textContent = p.fmt;
        svg.appendChild(text);

        const dateText = document.createElementNS(svgNS, "text");
        dateText.setAttribute("x", x);
        dateText.setAttribute("y", startY + chartH + 20);
        dateText.setAttribute("text-anchor", "middle");
        dateText.setAttribute("fill", "#848e9c");
        dateText.setAttribute("font-size", "10");
        dateText.textContent = p.date;
        svg.appendChild(dateText);
      });

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", pathD);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", lineColor);
      path.setAttribute("stroke-width", "3");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.insertBefore(path, svg.firstChild);

      chartPlaceholder.appendChild(svg);
    }

    btnNetIncome.addEventListener("click", () => {
      currentMetric = "netIncome";
      btnNetIncome.classList.add("active");
      btnOCF.classList.remove("active");
      btnFCF.classList.remove("active");
      updateUIControls();
      renderChart(getCurrentDataset());
    });

    btnOCF.addEventListener("click", () => {
      currentMetric = "ocf";
      btnOCF.classList.add("active");
      btnNetIncome.classList.remove("active");
      btnFCF.classList.remove("active");
      updateUIControls();
      renderChart(getCurrentDataset());
    });

    btnFCF.addEventListener("click", () => {
      currentMetric = "fcf";
      btnFCF.classList.add("active");
      btnNetIncome.classList.remove("active");
      btnOCF.classList.remove("active");
      updateUIControls();
      renderChart(getCurrentDataset());
    });

    btnQuarterly.addEventListener("click", () => {
      currentPeriod = "quarterly";
      btnQuarterly.classList.add("active");
      btnAnnual.classList.remove("active");
      updateUIControls();
      renderChart(getCurrentDataset());
    });

    btnAnnual.addEventListener("click", () => {
      currentPeriod = "annual";
      btnAnnual.classList.add("active");
      btnQuarterly.classList.remove("active");
      updateUIControls();
      renderChart(getCurrentDataset());
    });

    updateUIControls();
    renderChart(getCurrentDataset());

  } catch (e) {
    console.warn("Financials & Cash Flow API Error:", e);
    chartPlaceholder.innerHTML = `<span style="color:#f7525f;">${state.lang === "no" ? "Kontantstrøms- og inntjeningsdata er begrenset for denne børsen." : "Financial and cash flow data unavailable or restricted for this exchange."}</span>`;
  }
}

async function fetchAndRenderInsiders(ticker) {
  const container = document.getElementById("insiders-list-container");
  if (!container) return;

  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const staticTitleEl = document.getElementById("insiders-static-title");
  if (staticTitleEl) {
    staticTitleEl.innerText = state.lang === "no" ? "Innsidere & Handelstrend" : "Insider Trades & Trend";
  }

  let rawTicker = ticker;
  if (rawTicker.includes(":")) rawTicker = rawTicker.split(":")[1];

  let yahooSym = ticker;
  if (state.marketPrefix === "SSE") yahooSym += ".SS";
  else if (state.marketPrefix === "EPA") yahooSym += ".PA";
  else if (state.marketPrefix === "AMS") yahooSym += ".AS";
  else if (state.marketPrefix === "EBR") yahooSym += ".BR";
  else if (state.marketPrefix === "ELI") yahooSym += ".LS";
  else if (state.marketPrefix === "OSE") yahooSym += ".OL";
  else if (state.marketPrefix === "XETR") yahooSym += ".DE";
  else if (state.marketPrefix === "OMXSTO") yahooSym += ".ST";
  else if (state.marketPrefix === "OMXC") yahooSym += ".CO";

  container.innerHTML = "";
  const card = document.createElement("div");
  card.className = "earnings-card";
  card.style.cssText = "display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 100%; box-sizing: border-box;";

  const desc = document.createElement("div");
  desc.style.cssText = "font-size: 11px; color: #848e9c;";
  desc.textContent = state.lang === "no" ? "AI Analyse av volum, antall kjøpere og stillingstittel:" : "AI Analysis of volume, buyer count, and executive positions:";
  card.appendChild(desc);

  const dashPlaceholder = document.createElement("div");
  const bgC = state.theme === "light" ? "#f8f9fa" : "#181c25";
  const bdrC = state.theme === "light" ? "#e0e3eb" : "#2a2e39";
  const txtC = state.theme === "light" ? "#131722" : "#d1d4dc";
  
  dashPlaceholder.style.cssText = `width: 100%; min-height: 140px; background: ${bgC}; border: 1px solid ${bdrC}; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #848e9c; padding: 12px; box-sizing: border-box; flex-direction: column;`;
  dashPlaceholder.textContent = state.lang === "no" ? "Henter innsiderdata..." : "Loading insider activity...";
  card.appendChild(dashPlaceholder);

  const link = document.createElement("a");
  link.href = `https://finance.yahoo.com/quote/${encodeURIComponent(yahooSym)}/insider-transactions/`;
  link.target = "_blank";
  link.className = "report-analyst-link";
  link.textContent = `${t.insidersLink || "View details on Yahoo Finance ↗"} (${ticker})`;
  card.appendChild(link);

  container.appendChild(card);

  const isNonUS = ["SSE", "EPA", "AMS", "EBR", "ELI", "OSE", "XETR", "OMXSTO", "OMXC"].includes(state.marketPrefix);
  if (isNonUS) {
    dashPlaceholder.innerHTML = `<span style="color:#f7525f; text-align:center; font-size:11px; line-height:1.4;">${state.lang === "no" ? "🔒 Innsiderdata er ikke tilgjengelig for denne børsen via direkte API. Bruk lenken nedenfor." : "🔒 Insider data restricted or unavailable for this exchange via direct API. Use the link below."}</span>`;
    return;
  }

  try {
    let url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooSym)}?modules=insiderTransactions,netSharePurchaseActivity`;
    let res = await fetch(url);
    
    if (!res.ok) {
      const crumbRes = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb').catch(() => {});
      if (crumbRes && crumbRes.ok) {
        const crumb = await crumbRes.text();
        url += `&crumb=${encodeURIComponent(crumb)}`;
        res = await fetch(url);
      }
    }

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    const netActivity = data.quoteSummary?.result?.[0]?.netSharePurchaseActivity;
    const txs = data.quoteSummary?.result?.[0]?.insiderTransactions?.transactions;

    if (!netActivity && (!txs || txs.length === 0)) {
      throw new Error("No insider transactions available");
    }

    const monthBuysShares = netActivity?.buyInfoShares?.raw || 0;
    const monthSellsShares = netActivity?.sellInfoShares?.raw || 0;
    const totalBuyers = netActivity?.buyInfoCount?.raw || 0;

    const now = Date.now();
    const sixMonthsMs = 180 * 24 * 60 * 60 * 1000;
    let monthPositions = new Set();

    if (txs) {
      txs.forEach(tx => {
        const txDate = (tx.startDate?.raw || 0) * 1000;
        const txt = (tx.transactionText || "").toLowerCase();
        if (txDate > 0 && txDate > now - sixMonthsMs) {
           if (txt.includes("buy") || txt.includes("purchase")) {
              const relation = (tx.filerRelation || "").trim();
              if (relation) monthPositions.add(relation);
           }
        }
      });
    }

    let trendLevel = 0;
    let trendText = state.lang === "no" ? "Nøytral / Lite Aktivitet" : "Neutral / Low Activity";
    let trendColor = "#848e9c";

    if (monthBuysShares > (monthSellsShares * 1.30)) {
      trendLevel = 2; 
    } else if (monthBuysShares > (monthSellsShares * 1.10)) {
      trendLevel = 1; 
    } else if (monthSellsShares > (monthBuysShares * 1.30)) {
      trendLevel = -2; 
    } else if (monthSellsShares > (monthBuysShares * 1.10)) {
      trendLevel = -1; 
    } else if (monthBuysShares > 0 || monthSellsShares > 0) {
      trendLevel = 0; 
      trendText = state.lang === "no" ? "Balansert Volum (Nøytral)" : "Balanced Volume (Neutral)";
    }

    const cLevel = ["ceo", "cfo", "director", "president", "chief", "chairman"];
    const hasCLevel = Array.from(monthPositions).some(pos => cLevel.some(c => pos.toLowerCase().includes(c)));
    
    if ((totalBuyers > 1 || hasCLevel) && trendLevel > 0) {
      trendLevel = 3;
    }

    if (trendLevel === 3) {
       trendText = state.lang === "no" ? "Sterk Kjøpstrend 🔥" : "Strong Buy Trend 🔥";
       trendColor = "#22ab94";
    } else if (trendLevel === 2) {
       trendText = state.lang === "no" ? "Høy Kjøpsovervekt 🚀" : "High Buying Pressure 🚀";
       trendColor = "#22ab94";
    } else if (trendLevel === 1) {
       trendText = state.lang === "no" ? "Kjøpsovervekt 📈" : "Buying Pressure 📈";
       trendColor = "#22ab94";
    } else if (trendLevel === -1) {
       trendText = state.lang === "no" ? "Salgsovervekt 📉" : "Selling Pressure 📉";
       trendColor = "#f7525f";
    } else if (trendLevel === -2) {
       trendText = state.lang === "no" ? "Høy Salgsovervekt ⚠️" : "High Selling Pressure ⚠️";
       trendColor = "#f7525f";
    }

    if (monthBuysShares === 0 && monthSellsShares === 0) {
       trendText = state.lang === "no" ? "Ingen Innsideraktivitet 💤" : "No Insider Activity 💤";
       trendColor = "#848e9c";
    }

    const formatNum = (num) => new Intl.NumberFormat(state.lang === "no" ? "nb-NO" : "en-US").format(num);

    dashPlaceholder.innerHTML = "";
    dashPlaceholder.style.alignItems = "flex-start";
    dashPlaceholder.style.justifyContent = "flex-start";

    const headerDiv = document.createElement("div");
    headerDiv.style.cssText = `font-size: 14px; font-weight: bold; color: ${trendColor}; margin-bottom: 12px;`;
    headerDiv.textContent = trendText;
    dashPlaceholder.appendChild(headerDiv);

    const l30Title = document.createElement("div");
    l30Title.style.cssText = `font-size: 11px; font-weight: bold; color: ${txtC}; margin-bottom: 4px; display: flex; justify-content: space-between; width: 100%;`;
    l30Title.innerHTML = state.lang === "no" 
      ? `<span>Siste 6 måneder:</span><span style="color:#848e9c; font-weight:normal;">Totalt aksjer</span>` 
      : `<span>Last 6 Months:</span><span style="color:#848e9c; font-weight:normal;">Total Shares</span>`;
    dashPlaceholder.appendChild(l30Title);

    const totalSharesTraded = monthBuysShares + monthSellsShares;
    let buyPct = 0;
    let sellPct = 0;
    
    if (totalSharesTraded > 0) {
      buyPct = (monthBuysShares / totalSharesTraded) * 100;
      sellPct = (monthSellsShares / totalSharesTraded) * 100;
    }

    const barHtml = totalSharesTraded > 0 ? `
      <div style="width: 100%; height: 6px; background: ${state.theme === "light" ? "#e0e3eb" : "#2a2e39"}; border-radius: 3px; display: flex; overflow: hidden; margin-top: 10px;">
        <div style="width: ${buyPct}%; background: #22ab94; height: 100%; transition: width 0.5s ease;"></div>
        <div style="width: ${sellPct}%; background: #f7525f; height: 100%; transition: width 0.5s ease;"></div>
      </div>
    ` : "";

    const l30Box = document.createElement("div");
    l30Box.style.cssText = `display: flex; flex-direction: column; width: 100%; background: ${state.theme === "light" ? "#ffffff" : "#131722"}; padding: 10px 10px 12px 10px; border-radius: 4px; border: 1px solid ${bdrC}; margin-bottom: 6px; box-sizing: border-box;`;
    l30Box.innerHTML = `
      <div style="display: flex; justify-content: space-between; width: 100%; font-size: 11px;">
        <span>${state.lang === "no" ? "Kjøpt:" : "Bought:"} <strong style="color: #22ab94">${formatNum(monthBuysShares)}</strong></span>
        <span>${state.lang === "no" ? "Solgt:" : "Sold:"} <strong style="color: #f7525f">${formatNum(monthSellsShares)}</strong></span>
      </div>
      ${barHtml}
    `;
    dashPlaceholder.appendChild(l30Box);

    if (monthBuysShares > 0) {
      const positionsText = Array.from(monthPositions).join(", ") || (state.lang === "no" ? "Ukjent" : "Unknown");
      const posInfo = document.createElement("div");
      posInfo.style.cssText = `font-size: 10px; color: #848e9c; font-style: italic;`;
      posInfo.innerHTML = state.lang === "no" 
        ? `<strong>${totalBuyers}</strong> innsidere kjøpte nylig. <br>Stilling(er): ${positionsText}.`
        : `<strong>${totalBuyers}</strong> insider(s) bought recently. <br>Position(s): ${positionsText}.`;
      dashPlaceholder.appendChild(posInfo);
    } else {
      const posInfo = document.createElement("div");
      posInfo.style.cssText = `font-size: 10px; color: #848e9c; font-style: italic;`;
      posInfo.textContent = state.lang === "no" ? "Ingen innsiderkjøp siste 6 måneder." : "No open-market insider buys in the last 6 months.";
      dashPlaceholder.appendChild(posInfo);
    }

  } catch (e) {
    dashPlaceholder.innerHTML = `<span style="color:#f7525f; text-align:center;">${state.lang === "no" ? "🔒 Innsiderdata er beskyttet eller utilgjengelig for denne aksjen. Bruk lenken nedenfor." : "🔒 Insider data restricted or unavailable for this symbol. Use the link below."}</span>`;
  }
}

async function fetchAndRenderHoldings(ticker) {
  const container = document.getElementById("holdings-list-container");
  if (!container) return;

  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const staticTitleEl = document.getElementById("holdings-static-title");
  if (staticTitleEl && t.holdersTitle) {
    staticTitleEl.innerText = t.holdersTitle;
  }

  let yahooSym = ticker;
  if (state.marketPrefix === "SSE") yahooSym += ".SS";
  else if (state.marketPrefix === "EPA") yahooSym += ".PA";
  else if (state.marketPrefix === "AMS") yahooSym += ".AS";
  else if (state.marketPrefix === "EBR") yahooSym += ".BR";
  else if (state.marketPrefix === "ELI") yahooSym += ".LS";
  else if (state.marketPrefix === "OSE") yahooSym += ".OL";
  else if (state.marketPrefix === "XETR") yahooSym += ".DE";
  else if (state.marketPrefix === "OMXSTO") yahooSym += ".ST";
  else if (state.marketPrefix === "OMXC") yahooSym += ".CO";

  container.innerHTML = "";
  const card = document.createElement("div");
  card.className = "earnings-card";
  card.style.cssText = "display: flex; flex-direction: column; align-items: flex-start; gap: 12px; width: 100%; box-sizing: border-box;";

  const desc = document.createElement("div");
  desc.style.cssText = "font-size: 11px; color: #848e9c;";
  desc.textContent = state.lang === "no" ? "Oversikt over institusjonelle eiere, fond og eierandel:" : "Overview of major holders, institutional ownership, and mutual funds:";
  card.appendChild(desc);

  const contentBox = document.createElement("div");
  const bgC = state.theme === "light" ? "#f8f9fa" : "#181c25";
  const bdrC = state.theme === "light" ? "#e0e3eb" : "#2a2e39";
  const txtC = state.theme === "light" ? "#131722" : "#d1d4dc";

  contentBox.style.cssText = `width: 100%; background: ${bgC}; border: 1px solid ${bdrC}; border-radius: 4px; padding: 10px; box-sizing: border-box; font-size: 11px; color: ${txtC};`;
  contentBox.textContent = state.lang === "no" ? "Henter eierdata..." : "Loading holder data...";
  card.appendChild(contentBox);

  const link = document.createElement("a");
  link.href = `https://finance.yahoo.com/quote/${encodeURIComponent(yahooSym)}/holders/`;
  link.target = "_blank";
  link.className = "report-analyst-link";
  link.textContent = `${t.holdersLink || "View ownership on Yahoo Finance ↗"} (${ticker})`;
  card.appendChild(link);

  container.appendChild(card);

  try {
    let url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooSym)}?modules=majorHoldersBreakdown,institutionOwnership,fundOwnership`;
    let res = await fetch(url);
    
    if (!res.ok) {
      const crumbRes = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb').catch(() => {});
      if (crumbRes && crumbRes.ok) {
        const crumb = await crumbRes.text();
        url += `&crumb=${encodeURIComponent(crumb)}`;
        res = await fetch(url);
      }
    }

    if (!res.ok) throw new Error("Failed to fetch holders");

    const data = await res.json();
    const resultObj = data.quoteSummary?.result?.[0] || {};
    const breakdown = resultObj.majorHoldersBreakdown || {};
    const instOwners = resultObj.institutionOwnership?.ownershipList || [];
    const fundOwners = resultObj.fundOwnership?.ownershipList || [];

    contentBox.innerHTML = "";
    contentBox.style.display = "flex";
    contentBox.style.flexDirection = "column";
    contentBox.style.gap = "12px";

    const formatPct = (val) => val?.fmt || (val?.raw !== undefined ? `${(val.raw * 100).toFixed(2)}%` : "N/A");
    const formatNum = (val) => val?.fmt || val?.raw || "N/A";

    const breakdownTable = document.createElement("table");
    breakdownTable.style.cssText = "width: 100%; border-collapse: collapse; font-size: 11px;";
    
    const breakdownItems = [
      { label: "% of Shares Held by All Insider", val: formatPct(breakdown.insidersPercentHeld) },
      { label: "% of Shares Held by Institutions", val: formatPct(breakdown.institutionsPercentHeld) },
      { label: "% of Float Held by Institutions", val: formatPct(breakdown.institutionsFloatPercentHeld) },
      { label: "Number of Institutions Holding Shares", val: formatNum(breakdown.institutionsCount) }
    ];

    breakdownItems.forEach(item => {
      const tr = document.createElement("tr");
      tr.style.borderBottom = `1px solid ${bdrC}`;
      tr.innerHTML = `
        <td style="padding: 4px 0; color: #848e9c;">${item.label}</td>
        <td style="padding: 4px 0; text-align: right; font-weight: bold;">${item.val}</td>
      `;
      breakdownTable.appendChild(tr);
    });
    contentBox.appendChild(breakdownTable);

    function buildOwnerTable(titleText, ownersList) {
      if (!ownersList || ownersList.length === 0) return;

      const title = document.createElement("div");
      title.style.cssText = `font-weight: bold; font-size: 12px; border-bottom: 1px solid ${bdrC}; padding-bottom: 4px; margin-top: 4px;`;
      title.textContent = titleText;
      contentBox.appendChild(title);

      const table = document.createElement("table");
      table.style.cssText = "width: 100%; border-collapse: collapse; font-size: 10px;";

      // UPDATED HEADERS TO MATCH SCREENSHOT
      const headerTr = document.createElement("tr");
      headerTr.style.cssText = `color: #848e9c; border-bottom: 1px solid ${bdrC};`;
      headerTr.innerHTML = `
        <th style="text-align: left; padding: 2px 0;">Holder</th>
        <th style="text-align: right; padding: 2px 0;">Shares</th>
        <th style="text-align: right; padding: 2px 0;">Date Reported</th>
        <th style="text-align: right; padding: 2px 0;">% Out</th>
        <th style="text-align: right; padding: 2px 0;">Value</th>
      `;
      table.appendChild(headerTr);

      ownersList.slice(0, 10).forEach(owner => {
        const tr = document.createElement("tr");
        tr.style.borderBottom = `1px solid ${bdrC}`;
        
        const holderName = owner.organization || "Unknown";
        const sharesHeld = owner.position?.fmt || formatVal(owner.position?.raw || 0);
        // ADDED DATE REPORTED AND VALUE DATA
        const dateReported = owner.reportDate?.fmt || "-";
        const pctOut = formatPct(owner.pctHeld);
        const valueHeld = owner.value?.fmt || formatVal(owner.value?.raw || 0);

        tr.innerHTML = `
          <td style="padding: 4px 0; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${holderName}">${holderName}</td>
          <td style="padding: 4px 0; text-align: right;">${sharesHeld}</td>
          <td style="padding: 4px 0; text-align: right;">${dateReported}</td>
          <td style="padding: 4px 0; text-align: right; font-weight: bold; color: #22ab94;">${pctOut}</td>
          <td style="padding: 4px 0; text-align: right;">${valueHeld}</td>
        `;
        table.appendChild(tr);
      });

      contentBox.appendChild(table);
    }

    buildOwnerTable(state.lang === "no" ? "Topp Institusjonelle Eiere" : "Top Institutional Holders", instOwners);
    buildOwnerTable(state.lang === "no" ? "Topp Verdipapirfond Eiere" : "Top Mutual Fund Holders", fundOwners);

  } catch (e) {
    contentBox.innerHTML = `<span style="color:#f7525f;">${state.lang === "no" ? "Kunne ikke laste eierdata for denne aksjen." : "Could not load institutional holder data."}</span>`;
  }
}

function updateBannerStatus() {
  const bannerBtn = document.getElementById("compact-banner-btn");
  if (!bannerBtn) return;
  if (state.isPro) {
    bannerBtn.innerText = "⭐ PRO";
    bannerBtn.classList.add("pro-active");
    bannerBtn.style.cursor = "default";
  } else {
    bannerBtn.innerText = "⭐ PRO (€14.99/yr)";
    bannerBtn.classList.remove("pro-active");
    bannerBtn.style.cursor = "pointer";
  }
}

async function checkTipAvailability() {
  const storage = await chrome.storage.local.get(["installDate"]);
  let installDate = storage.installDate;
  if (!installDate) {
    installDate = Date.now();
    await chrome.storage.local.set({ installDate });
  }

  const daysPassed = (Date.now() - installDate) / (1000 * 60 * 60 * 24);
  const tipCard = document.querySelector(".stock-tip-card");
  
  if (!state.isPro && daysPassed > 3) {
    if (tipCard) {
      tipCard.style.opacity = "0.6";
      const descEl = document.getElementById("stock-tip-desc");
      if (descEl) descEl.innerText = state.lang === "no" ? "🔒 Momentum-skann prøveperiode utløpt. Oppgrader til PRO." : "🔒 Momentum Scan trial expired. Upgrade to PRO.";
      const badgeEl = document.getElementById("stock-tip-symbol");
      if (badgeEl) {
        badgeEl.innerText = "PRO";
        badgeEl.href = "#";
        badgeEl.addEventListener("click", (e) => {
          e.preventDefault();
          if (extpay) extpay.openPaymentPage();
        });
      }
    }
  }
}

function openApiModal() {
  const apiModal = document.getElementById("api-modal");
  if (apiModal) {
    document.getElementById("api-modal-name-input").value = "";
    document.getElementById("api-modal-url-input").value = "";
    apiModal.classList.remove("hidden");
  }
}

function closeApiModal() {
  const apiModal = document.getElementById("api-modal");
  if (apiModal) apiModal.classList.add("hidden");
}

function saveCustomApi() {
  const nameInput = document.getElementById("api-modal-name-input");
  const urlInput = document.getElementById("api-modal-url-input");
  if (!nameInput || !urlInput) return;

  const name = nameInput.value.trim();
  const url = urlInput.value.trim();
  if (name && url) {
    if (!state.customApis) state.customApis = [];
    state.customApis.push({ name, url });
    saveState();
    renderCustomApiList();
    fetchAndRenderNews();
  }
  closeApiModal();
}

function renderCustomApiList() {
  const container = document.getElementById("custom-api-list");
  const addBtn = document.getElementById("add-api-btn");
  if (!container || !addBtn) return;

  container.innerHTML = "";

  if (!state.isPro) {
    addBtn.style.display = "none";
    const item = document.createElement("div");
    item.className = "api-item";
    item.style.cssText = "color: #e53935; cursor: pointer; font-weight: bold; justify-content: center; padding: 4px 0;";
    item.title = "Click to upgrade";
    item.textContent = "🔒 Custom Endpoints / API are PRO Only (€14.99/yr)";
    item.addEventListener("click", () => {
      if (extpay) extpay.openPaymentPage();
    });
    container.appendChild(item);
    return;
  }

  addBtn.style.display = "inline-block";
  
  const defItem = document.createElement("div");
  defItem.className = "api-item";
  const defRoute = document.createElement("span");
  defRoute.className = "api-route";
  defRoute.textContent = "GET https://news.google.com/rss";
  const defSt = document.createElement("span");
  defSt.className = "api-st";
  defSt.textContent = "Connected";
  defItem.appendChild(defRoute);
  defItem.appendChild(defSt);
  container.appendChild(defItem);

  if (state.customApis && state.customApis.length > 0) {
    state.customApis.forEach((api, index) => {
      const item = document.createElement("div");
      item.className = "api-item";
      
      const route = document.createElement("span");
      route.className = "api-route";
      route.title = api.url;
      route.textContent = `GET ${api.name}`;
      
      const rightSpan = document.createElement("span");
      rightSpan.style.cssText = "display:flex;gap:6px;align-items:center;";
      
      const st = document.createElement("span");
      st.className = "api-st";
      st.textContent = "Active";
      
      const removeSpan = document.createElement("span");
      removeSpan.style.cssText = "cursor:pointer;color:#e53935;font-weight:bold;";
      removeSpan.title = "Remove";
      removeSpan.textContent = "✕";
      removeSpan.addEventListener("click", () => {
        state.customApis.splice(index, 1);
        saveState();
        renderCustomApiList();
        fetchAndRenderNews();
      });
      
      rightSpan.appendChild(st);
      rightSpan.appendChild(removeSpan);
      item.appendChild(route);
      item.appendChild(rightSpan);
      container.appendChild(item);
    });
  }
}

function openEditModal(index, currentRaw) {
  if (!state.isPro && index >= MAX_TICKERS_FREE) {
    alert(state.lang === "no" ? "🔒 Redigering av aksje slot #4+ krever PRO-versjon. Oppgrader for ubegrenset tilgang!" : "🔒 Editing ticker slot #4+ requires PRO. Upgrade for unlimited access!");
    if (extpay) extpay.openPaymentPage();
    return;
  }

  editingTargetIndex = index;
  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const titleEl = document.getElementById("edit-modal-title");
  const labelEl = document.getElementById("edit-modal-label");
  const inputEl = document.getElementById("edit-modal-input");
  const modalEl = document.getElementById("edit-modal");

  if (titleEl) titleEl.innerText = t.editTickerTitle;
  if (labelEl) labelEl.innerText = t.editPromptLabel;
  
  if (inputEl) inputEl.value = currentRaw === "NEW" ? "" : currentRaw;
  
  if (modalEl) modalEl.classList.remove("hidden");
  if (inputEl) setTimeout(() => inputEl.focus(), 50);
}

function closeModal() {
  const modalEl = document.getElementById("edit-modal");
  if (modalEl) modalEl.classList.add("hidden");
  
  if (editingTargetIndex >= 0) {
    const currentList = state.exchangeTickers[state.marketPrefix];
    if (currentList && currentList[editingTargetIndex] === "NEW") {
      currentList.splice(editingTargetIndex, 1);
      saveState();
      renderTickerBar();
    }
  }
  editingTargetIndex = -1;
}

function deleteModalTicker() {
  if (editingTargetIndex >= 0) {
    const currentList = state.exchangeTickers[state.marketPrefix] || EXCHANGE_TICKERS[state.marketPrefix];
    
    if (currentList.length > 1) {
      currentList.splice(editingTargetIndex, 1);
      
      if (state.activeTickerIndex === editingTargetIndex) {
        state.activeTickerIndex = 0;
      } else if (state.activeTickerIndex > editingTargetIndex) {
        state.activeTickerIndex--;
      } else if (state.activeTickerIndex < editingTargetIndex) {
        // no-op
      }
      
      saveState();
      renderTickerBar();
      renderTradingViewChart();
      renderTradingViewFinancials();
      updateActiveStockPrice();
      fetchAndRenderNews();
      
      const newActive = currentList[state.activeTickerIndex];
      const earningsPane = document.getElementById("earnings-content-pane");
      if (earningsPane && !earningsPane.classList.contains("hidden")) fetchAndRenderEarnings(newActive);
      const insidersPane = document.getElementById("insiders-content-pane");
      if (insidersPane && !insidersPane.classList.contains("hidden")) fetchAndRenderInsiders(newActive);
      const holdingsPane = document.getElementById("holdings-content-pane");
      if (holdingsPane && !holdingsPane.classList.contains("hidden")) fetchAndRenderHoldings(newActive);
      
    } else {
      alert(state.lang === "no" ? "Du må ha minst én aksje i listen." : "You must have at least one ticker in the list.");
    }
  }
  
  editingTargetIndex = -1;
  const modalEl = document.getElementById("edit-modal");
  if (modalEl) modalEl.classList.add("hidden");
}

function saveModalTicker() {
  const inputEl = document.getElementById("edit-modal-input");
  if (!inputEl) return;

  const inputVal = inputEl.value.trim().toUpperCase();
  if (inputVal && editingTargetIndex >= 0) {
    if (!state.isPro && editingTargetIndex >= MAX_TICKERS_FREE) {
      alert(state.lang === "no" ? "🔒 Redigering krever PRO-versjon. Oppgrader for ubegrenset tilgang!" : "🔒 Editing requires PRO. Upgrade for unlimited access!");
      if (extpay) extpay.openPaymentPage();
      closeModal();
      return;
    }

    const cleanRaw = inputVal.includes(":") ? inputVal.split(":")[1] : inputVal;
    const currentList = state.exchangeTickers[state.marketPrefix] || EXCHANGE_TICKERS[state.marketPrefix];
    currentList[editingTargetIndex] = cleanRaw;
    
    state.activeTickerIndex = editingTargetIndex;

    saveState();
    renderTickerBar();
    renderTradingViewChart();
    renderTradingViewFinancials();
    updateActiveStockPrice();
    fetchAndRenderNews();
  }
  closeModal();
}

function translateStaticUI() {
  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const refreshLabelEl = document.getElementById("refresh-label");
  const exchangeLabelEl = document.getElementById("exchange-label");
  const stockTipHeaderEl = document.getElementById("stock-tip-header");
  const manualRefreshBtn = document.getElementById("manual-refresh-btn");
  const apiSectionTitle = document.getElementById("api-section-title");
  const addApiBtn = document.getElementById("add-api-btn");
  const modalDeleteBtn = document.getElementById("modal-delete-btn");

  const earningsTitleEl = document.getElementById("earnings-static-title");
  const insidersTitleEl = document.getElementById("insiders-static-title");
  const holdingsTitleEl = document.getElementById("holdings-static-title");

  if (refreshLabelEl) refreshLabelEl.innerText = t.autoRefreshLabel;
  if (exchangeLabelEl) exchangeLabelEl.innerText = t.exchangeLabel;
  if (stockTipHeaderEl) stockTipHeaderEl.innerText = t.stockTipHeader;
  if (manualRefreshBtn) manualRefreshBtn.title = t.refreshBtnTitle;
  if (apiSectionTitle) apiSectionTitle.innerText = "Custom Endpoints / API";
  if (addApiBtn) addApiBtn.innerText = t.addApiBtn;
  if (modalDeleteBtn) modalDeleteBtn.innerText = state.lang === "no" ? "Slett" : "Delete";

  if (earningsTitleEl && t.earningsTitle) earningsTitleEl.innerText = t.earningsTitle;
  if (insidersTitleEl && t.insidersTitle) insidersTitleEl.innerText = t.insidersTitle;
  if (holdingsTitleEl && t.holdersTitle) holdingsTitleEl.innerText = t.holdersTitle;

  updateBannerStatus();
  renderStockTipCard();
}

function renderStockTipCard() {
  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  const badgeEl = document.getElementById("stock-tip-symbol");
  const descEl = document.getElementById("stock-tip-desc");
  if (!badgeEl || !descEl) return;

  // Hover text goes only on the scan's own parts (header, ticker, score), not the whole card,
  // so the 👁 / 🔄 / 💡 Tips controls next to it don't show it
  const tipCard = document.querySelector(".stock-tip-card");
  if (tipCard) tipCard.removeAttribute("title");
  const tipLeft = document.querySelector(".stock-tip-left");
  const setTipHover = (text) => {
    if (tipLeft) tipLeft.title = text;
    descEl.title = text;
  };
  const disclaimer = t.tipDisclaimer || TICKERPULSE_I18N.en.tipDisclaimer;
  setTipHover(disclaimer);

  if (state.stockTip && state.stockTip.symbol !== "--") {
    const sym = state.stockTip.symbol;
    badgeEl.innerText = sym;
    let yahooSym = sym;
    if (state.marketPrefix === "SSE") yahooSym += ".SS";
    else if (state.marketPrefix === "EPA") yahooSym += ".PA";
    else if (state.marketPrefix === "AMS") yahooSym += ".AS";
    else if (state.marketPrefix === "EBR") yahooSym += ".BR";
    else if (state.marketPrefix === "ELI") yahooSym += ".LS";
    else if (state.marketPrefix === "OSE") yahooSym += ".OL";
    else if (state.marketPrefix === "XETR") yahooSym += ".DE";
    else if (state.marketPrefix === "OMXSTO") yahooSym += ".ST";
    else if (state.marketPrefix === "OMXC") yahooSym += ".CO";
    
    badgeEl.href = `https://finance.yahoo.com/quote/${encodeURIComponent(yahooSym)}`;
    badgeEl.style.textDecoration = "none";
    badgeEl.style.color = "#fff";
    
    // Multi-factor picks show their reasons as icons ("7/10 · 📈+34% · 👤 · 📊"); the tooltip spells them out
    const reasons = state.stockTip.reasons || [];
    if (reasons.length > 0) {
      const labels = t.tipReasons || TICKERPULSE_I18N.en.tipReasons;
      const icons = { trend: "📈", today: "⚡", insider: "👤", famous: "⭐", quarter: "📊", dividend: "💰", news: "📰" };
      const iconText = reasons.map(r => `${icons[r.key] || ""}${["trend", "today", "dividend"].includes(r.key) ? r.value || "" : ""}`).join(" · ");
      const reasonLines = reasons.map(r => `${icons[r.key] || "•"} ${(labels[r.key] || r.key).replace("{v}", r.value || "")}`);
      descEl.innerText = `${state.stockTip.score}/10 · ${iconText}`;
      setTipHover(`${sym} ${state.stockTip.score}/10\n${reasonLines.join("\n")}\n\n${disclaimer}`);
    } else {
      descEl.innerText = t.stockTipDesc
        .replace("{ticker}", sym)
        .replace("{score}", state.stockTip.score);
    }
  } else {
    badgeEl.innerText = "--";
    badgeEl.href = "#";
    descEl.innerText = t.noTipAvailable;
  }
}

// Global variables for edit mode and caching
let isTickerEditMode = false;
let tickerPriceCache = {};

function applyPriceToSpan(span, data, isActive) {
  if (!span || !data) return;
  const sign = data.pct > 0 ? "+" : "";
  span.textContent = `${sign}${data.pct.toFixed(2)}%`;
  
  // Use green/red for inactive tabs; keep it white for the active red tab
  if (!isActive) {
    span.style.color = data.pct >= 0 ? "#81c784" : "#e57373";
  } else {
    span.style.color = "#ffffff";
  }
}

function renderTickerBar() {
  const bar = document.getElementById("ticker-bar");
  if (!bar) return;
  bar.innerHTML = "";
  const currentList = getCurrentStocks();
  const fullList = state.exchangeTickers[state.marketPrefix] || EXCHANGE_TICKERS[state.marketPrefix];

  currentList.forEach((rawTicker, index) => {
    const container = document.createElement("div");
    container.className = "ticker-btn-wrapper";

    // Only allow drag-and-drop moving if we are in Edit Mode
    if (isTickerEditMode) {
      container.draggable = true;
      container.style.cursor = "grab";
      
      container.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', index);
        setTimeout(() => container.style.opacity = '0.4', 0);
      });
      
      container.addEventListener('dragend', () => {
        container.style.opacity = '1';
      });
      
      container.addEventListener('dragover', (e) => {
        e.preventDefault();
        container.style.border = '1px dashed #e53935';
      });
      
      container.addEventListener('dragleave', () => {
        container.style.border = '';
      });
      
      container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.style.border = '';
        const fromIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
        const toIndex = index;
        
        if (fromIndex !== toIndex && !isNaN(fromIndex)) {
          const [movedItem] = fullList.splice(fromIndex, 1);
          fullList.splice(toIndex, 0, movedItem);

          if (state.activeTickerIndex === fromIndex) {
            state.activeTickerIndex = toIndex;
          } else if (state.activeTickerIndex > fromIndex && state.activeTickerIndex <= toIndex) {
            state.activeTickerIndex--;
          } else if (state.activeTickerIndex < fromIndex && state.activeTickerIndex >= toIndex) {
            state.activeTickerIndex++;
          }

          saveState();
          renderTickerBar();
        }
      });
    }

    const btn = document.createElement("button");
    const isActive = index === state.activeTickerIndex;

    let btnClasses = ["ticker-btn"];
    if (isActive) btnClasses.push("active");

    btn.className = btnClasses.join(" ");
    
    // 1. Set Ticker Name
    const nameSpan = document.createElement("span");
    nameSpan.textContent = rawTicker;
    btn.appendChild(nameSpan);

    // 2. Fetch and show percentage if NOT in edit mode
    if (!isTickerEditMode) {
      const pctSpan = document.createElement("span");
      pctSpan.style.cssText = "font-size: 9.5px; margin-left: 5px; opacity: 0.9; font-weight: bold;";
      pctSpan.textContent = "(...)";
      btn.appendChild(pctSpan);

      // Use cache to prevent API spam on clicks (refetches if older than 30s)
      const now = Date.now();
      if (tickerPriceCache[rawTicker] && (now - tickerPriceCache[rawTicker].timestamp < 30000)) {
        applyPriceToSpan(pctSpan, tickerPriceCache[rawTicker].data, isActive);
      } else {
        fetchStockPriceData(rawTicker).then(data => {
          if (data) {
            tickerPriceCache[rawTicker] = { data, timestamp: Date.now() };
            applyPriceToSpan(pctSpan, data, isActive);
          } else {
            pctSpan.textContent = "";
          }
        });
      }
    }

    btn.addEventListener("click", async () => {
      if (isTickerEditMode) return; // Prevent switching active tickers while organizing
      
      state.activeTickerIndex = index;
      saveState();
      renderTickerBar();
      renderTradingViewChart();
      renderTradingViewFinancials();
      updateActiveStockPrice();
      renderActiveTickerNews();

      if (!state.newsCache[rawTicker] || state.newsCache[rawTicker].length === 0) {
        const articles = await fetchSingleStockNews(rawTicker);
        articles.sort((a, b) => b.datetime - a.datetime);
        state.newsCache[rawTicker] = articles;
        if (state.activeTickerIndex === index) {
          renderActiveTickerNews();
        }
      }

      const activeEarningsPane = document.getElementById("earnings-content-pane");
      if (activeEarningsPane && !activeEarningsPane.classList.contains("hidden")) {
        fetchAndRenderEarnings(rawTicker);
      }
      const activeInsidersPane = document.getElementById("insiders-content-pane");
      if (activeInsidersPane && !activeInsidersPane.classList.contains("hidden")) {
        fetchAndRenderInsiders(rawTicker);
      }
      const activeHoldingsPane = document.getElementById("holdings-content-pane");
      if (activeHoldingsPane && !activeHoldingsPane.classList.contains("hidden")) {
        fetchAndRenderHoldings(rawTicker);
      }
    });

    container.appendChild(btn);

    // Show individual pencil icons ONLY in edit mode
    if (isTickerEditMode) {
      const editBtn = document.createElement("span");
      editBtn.className = "ticker-edit-icon";
      editBtn.textContent = "✏️";
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openEditModal(index, rawTicker);
      });
      container.appendChild(editBtn);
    }

    bar.appendChild(container);
  });

  // Add "+" Button ONLY in edit mode
  if (isTickerEditMode) {
    const addBtn = document.createElement("button");
    addBtn.className = "ticker-btn add-ticker-btn";
    addBtn.innerText = "+";
    addBtn.addEventListener("click", () => {
      if (!state.isPro && fullList.length >= MAX_TICKERS_FREE) {
        alert(state.lang === "no" ? "🔒 Gratis-versjonen tillater maks 3 aksjer. Oppgrader til PRO for å legge til flere." : "🔒 Free version allows max 3 tickers. Upgrade to PRO to add more.");
        if (extpay) extpay.openPaymentPage();
        return;
      }
      fullList.push("NEW");
      saveState();
      renderTickerBar();
      openEditModal(fullList.length - 1, "NEW");
    });
    bar.appendChild(addBtn);
  }

  // Master Edit / Done Button (Always visible on the right)
  const masterEditBtn = document.createElement("button");
  masterEditBtn.className = "ticker-btn";
  masterEditBtn.style.cssText = "background: transparent; border: 1px dashed #64748b; color: #848e9c; border-radius: 4px; margin-left: auto; padding: 2px 8px; height: 24px;";
  masterEditBtn.innerText = isTickerEditMode ? "💾 Done" : "⚙️ Edit";
  masterEditBtn.addEventListener("click", () => {
    isTickerEditMode = !isTickerEditMode;
    renderTickerBar();
  });
  bar.appendChild(masterEditBtn);
}


let liveStreamSocket = null;

// --- IBKR FAST POLL: the bridge is local and free, so refresh the active ticker every few seconds (not every 180 s) ---
const IBKR_POLL_MS = 3000;
let ibkrPollBusy = false;
setInterval(async () => {
  if (state.apiProvider !== "ibkr" || document.hidden || ibkrPollBusy) return;
  if (state.assetClass && state.assetClass !== "stocks") return; // IBKR only serves stocks; other classes keep their normal refresh
  if (Date.now() < (window.ibkrFailUntil || 0)) return; // bridge down/logged out -> wait, don't hammer Yahoo as fallback
  ibkrPollBusy = true;
  try { await updateActiveStockPrice(); } catch (e) { /* ignore, next tick retries */ }
  ibkrPollBusy = false;
}, IBKR_POLL_MS);

// --- STREAM ROUTING: European stocks -> EODHD, everything else -> Twelve Data (or the user's chosen provider) ---
const EU_STOCK_MARKETS = ["OSE", "OMXSTO", "OMXC", "EPA", "AMS", "EBR", "ELI", "XETR"];
// EODHD exchange suffixes. NOTE: OSE -> "OL" is my best knowledge of EODHD's Oslo code; verify with EQNR.OL and change here if needed.
const EODHD_EU_SUFFIX = { OSE: "OL", OMXSTO: "ST", OMXC: "CO", EPA: "PA", AMS: "AS", EBR: "BR", ELI: "LS", XETR: "XETRA" };
const LIVE_CURRENCY_PREFIX = { OSE: "NOK ", OMXSTO: "SEK ", OMXC: "DKK ", EPA: "€", AMS: "€", EBR: "€", ELI: "€", XETR: "€" };

function isEuropeanStockSelection() {
  const stockLike = !state.assetClass || state.assetClass === "stocks" || state.assetClass === "indices";
  return stockLike && EU_STOCK_MARKETS.includes(state.marketPrefix);
}

function resolveStreamProvider() {
  const selected = state.apiProvider || "twelvedata";
  if (selected === "ibkr" || selected === "finnhub") return selected;
  const keys = state.apiKeys || {};
  if (isEuropeanStockSelection()) return "eodhd";
  if (selected === "eodhd" && keys.twelvedata) return "twelvedata";
  return selected;
}

function connectLiveStream(ticker) {
  const provider = resolveStreamProvider();
  const streamKey = `${provider}|${String(ticker).split(":").pop().toUpperCase()}`;
  // Already streaming this symbol -> do nothing (no reconnect, no extra credits)
  if (liveStreamSocket && window.activeStreamKey === streamKey && liveStreamSocket.readyState <= 1) return;
  // Provider already rejected this symbol (e.g. not on the free trial list) -> don't retry
  const failedAt = window.failedStreamKeys && window.failedStreamKeys.get(streamKey);
  if (failedAt && Date.now() - failedAt < 600000) return;

  // 1. Close and nullify existing active socket completely
  if (liveStreamSocket) {
    try {
      liveStreamSocket.close();
    } catch (e) {}
    liveStreamSocket = null;
  }
  window.activeWebSocket = null;
  window.activeStreamKey = null;
 
  // 2. Paywall & Key check: Only stream if PRO user and API key exists
 if (provider === "ibkr") return;
  const activeKey = state.apiKeys && state.apiKeys[provider] ? state.apiKeys[provider] : state.apiKey;
  if (!state.isPro || !activeKey) {
    console.log(`[Live Stream] Bypassed: User is not PRO or API Key is missing for ${provider}.`);
    return;
  }

  let cleanTicker = ticker;
  if (cleanTicker.includes(":")) cleanTicker = cleanTicker.split(":")[1];

// Format pair based on selected API Provider
  let formatTicker = cleanTicker;
  
  if (provider === "finnhub") {
    // Finnhub strictly requires exchange prefixes for Forex and Crypto
    if (state.assetClass === "crypto" && !cleanTicker.includes("/")) {
      formatTicker = `BINANCE:${cleanTicker.replace("USD", "")}USDT`;
    } else if (state.assetClass === "forex" && cleanTicker.length === 6) {
      formatTicker = `OANDA:${cleanTicker.substring(0,3)}_${cleanTicker.substring(3,6)}`;
    }
  } else if (provider === "eodhd") {
  // EODHD formatting
  if (state.assetClass === "crypto") {
    formatTicker = `${cleanTicker.replace("-USD", "").replace("USD", "")}-USD`;
  } else if (state.assetClass === "forex") {
    formatTicker = cleanTicker;
  } else if (isEuropeanStockSelection()) {
    formatTicker = `${cleanTicker}.${EODHD_EU_SUFFIX[state.marketPrefix]}`;
  } else {
    formatTicker = cleanTicker;
  }
} else {
  // Default Twelve Data Formatting
  if (state.assetClass === "forex" && cleanTicker.length === 6) {
    formatTicker = `${cleanTicker.substring(0,3)}/${cleanTicker.substring(3,6)}`;
  } else if (state.assetClass === "crypto" && !cleanTicker.includes("/")) {
    formatTicker = `${cleanTicker.replace("USD", "")}/USD`;
  }
}
  let wsUrl = "";

// 1. ROUTE THE CONNECTION URL
 if (provider === "eodhd") {
      const activeKey = state.apiKeys ? state.apiKeys.eodhd : (state.apiKey || "");
      if (state.assetClass === "crypto") {
        wsUrl = `wss://ws.eodhistoricaldata.com/ws/crypto?api_token=${encodeURIComponent(activeKey)}`;
      } else if (state.assetClass === "forex") {
        wsUrl = `wss://ws.eodhistoricaldata.com/ws/forex?api_token=${encodeURIComponent(activeKey)}`;
      } else if (isEuropeanStockSelection()) {
        wsUrl = `wss://ws.eodhistoricaldata.com/ws/eu?api_token=${encodeURIComponent(activeKey)}`;
      } else {
        wsUrl = `wss://ws.eodhistoricaldata.com/ws/us?api_token=${encodeURIComponent(activeKey)}`;
      }
    } else if (provider === "finnhub") {
      const activeKey = state.apiKeys ? state.apiKeys.finnhub : (state.apiKey || "");
      wsUrl = `wss://ws.finnhub.io?token=${encodeURIComponent(activeKey)}`;
    } else {
      const activeKey = state.apiKeys ? state.apiKeys.twelvedata : (state.apiKey || "");
      wsUrl = `wss://ws.twelvedata.com/v1/quotes/price?apikey=${encodeURIComponent(activeKey)}`;
    }

  try {
    liveStreamSocket = new WebSocket(wsUrl);
    const thisSocket = liveStreamSocket;
    window.activeWebSocket = thisSocket;
    window.activeStreamKey = streamKey;
    let heartbeatTimer = null;
    let opened = false;
    let openedAt = 0;
    let gotTick = false;
    let diagMsgs = 0;
    const curPrefix = isEuropeanStockSelection() ? (LIVE_CURRENCY_PREFIX[state.marketPrefix] || "") : "$";
    const normSym = s => String(s || "").toUpperCase().replace(/-/g, "");

liveStreamSocket.onopen = () => {
  opened = true;
  openedAt = Date.now();
  console.log(`[Live Stream] WebSocket connected for ${formatTicker} via ${provider}`);
  
  // Rerender chart so it automatically flips to Lightweight Charts on live connection
  renderTradingViewChart();
  if (provider === "twelvedata") {
    heartbeatTimer = setInterval(() => {
      if (thisSocket.readyState === WebSocket.OPEN) thisSocket.send(JSON.stringify({ action: "heartbeat" }));
    }, 10000);
  }

  // 2. ROUTE THE SUBSCRIPTION PAYLOAD
  if (provider === "finnhub") {
    liveStreamSocket.send(JSON.stringify({
      type: "subscribe",
      symbol: formatTicker
    }));
  } else if (provider === "eodhd") {
    liveStreamSocket.send(JSON.stringify({ action: "subscribe", symbols: formatTicker }));
  } else {
        // Twelve Data payload
        const payload = {
          action: "subscribe",
          params: { symbols: formatTicker }
        };
        
        liveStreamSocket.send(JSON.stringify(payload));
      }
    };

    liveStreamSocket.onclose = (ev) => {
     console.log(`[Live Stream] WebSocket disconnected (code ${ev && ev.code}${ev && ev.reason ? ", reason: " + ev.reason : ""}) -> Falling back to Advanced Chart`);
     clearInterval(heartbeatTimer);
     // Never opened, or opened and was dropped within 15 s without a single price -> provider is rejecting us (key/plan/limit). Pause retries.
     const rejected = !opened || (!gotTick && Date.now() - openedAt < 15000);
     if (rejected) {
       console.warn(`[Live Stream] ${provider} did not keep the connection for ${formatTicker} (key, plan or connection limit?) - pausing retries for 10 min`);
       (window.failedStreamKeys = window.failedStreamKeys || new Map()).set(streamKey, Date.now());
     }
     if (window.activeWebSocket === thisSocket) {
       window.activeWebSocket = null;
       window.activeStreamKey = null;
       // The failure key is set above, so this re-render cannot trigger a reconnect loop
       if (opened) renderTradingViewChart();
     }
  };

    liveStreamSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (provider === "eodhd" && diagMsgs < 5 && !(data.s && data.p != null)) {
        diagMsgs++;
        console.log(`[Live Stream] EODHD message: ${event.data}`);
      }
      if (data.event === "subscribe-status" && Array.isArray(data.fails) && data.fails.length > 0) {
        console.warn(`[Live Stream] Subscription rejected for ${formatTicker}: ${JSON.stringify(data.fails)} | full message: ${JSON.stringify(data)}`);
        (window.failedStreamKeys = window.failedStreamKeys || new Map()).set(streamKey, Date.now());
        thisSocket.close(); // onclose falls back to the TradingView chart
        return;
      }

      const eodhdStatus = data.status_code != null ? data.status_code : data.status;
      if (provider === "eodhd" && eodhdStatus != null && Number(eodhdStatus) !== 200) {
        console.warn(`[Live Stream] EODHD error for ${formatTicker}: ${JSON.stringify(data)}`);
        (window.failedStreamKeys = window.failedStreamKeys || new Map()).set(streamKey, Date.now());
        thisSocket.close();
        return;
      }

      let livePrice = null;

      // 3. ROUTE THE JSON RESPONSE PARSER
      if (provider === "finnhub") {
        if (data.type === "trade" && data.data && data.data.length > 0) {
          livePrice = parseFloat(data.data[0].p);
        }
      } else if (provider === "eodhd") {
        // Trades: {s, p, ...}; forex: {s, a, b, ...}. Match on the returned symbol (hyphen-insensitive).
        if (data.s && normSym(data.s) === normSym(formatTicker)) {
          let p = parseFloat(data.p);
          if (!isFinite(p) && data.a != null && data.b != null) p = (parseFloat(data.a) + parseFloat(data.b)) / 2;
          if (isFinite(p) && p > 0) livePrice = p;
        }
      } else {
        if (data.event === "price" && data.price) {
          livePrice = parseFloat(data.price);
        }
      }

      // 4. INJECT INTO UI (Shared logic across all providers)
      if (livePrice !== null) {
        gotTick = true;

      const priceSpan = document.getElementById("header-live-price");
        if (priceSpan && window.activePreviousClose) {
          const change = livePrice - window.activePreviousClose;
          const pct = (change / window.activePreviousClose) * 100;
          
          const sign = change >= 0 ? "+" : "";
          const color = change >= 0 ? "#22ab94" : "#f7525f";
          
          priceSpan.innerHTML = `${curPrefix}${livePrice.toFixed(2)} <span style="color: ${color}; margin-left: 8px;">${sign}${change.toFixed(2)} (${sign}${pct.toFixed(2)}%)</span> <span style="color: #848e9c; font-size: 0.8em; margin-left: 4px;">Live</span>`;
          priceSpan.style.color = "#E0E3EB";
        } else if (priceSpan) {
          priceSpan.textContent = `${curPrefix}${livePrice.toFixed(2)} (Live)`;
          priceSpan.style.color = "#22ab94";
        }

        // Update Lightweight Chart dynamically
        if (activeCandleSeries && activeLastCandle) {
          activeLastCandle.high = Math.max(activeLastCandle.high, livePrice);
          activeLastCandle.low = Math.min(activeLastCandle.low, livePrice);
          activeLastCandle.close = livePrice;
          
          activeCandleSeries.update(activeLastCandle);
        }
      }
    };

    liveStreamSocket.onerror = (err) => {
      console.warn("[Live Stream] WebSocket connection error:", err);
    };
  } catch (e) {
    console.error("[Live Stream] Could not establish WebSocket connection:", e);
  }
}

function renderTradingViewChart() {
  const container = document.getElementById("tradingview-widget-container");
  if (!container) return;

  const currentList = getCurrentStocks();
  let rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
  if (rawTicker.includes(":")) rawTicker = rawTicker.split(":")[1];

  // Stream only the active ticker; no-op if it is already connected
  connectLiveStream(rawTicker);

// FORCE UPPERCASE to prevent "Nasdaq" vs "NASDAQ" mismatches
  const safeTicker = rawTicker.trim().toUpperCase();
  let fullSymbol = safeTicker;
  let yahooSymbol = safeTicker;

 // 1. UNIVERSAL INDEX CATCHER (Catches indices even if they are in the "Stocks" list)
  const indMap = { SPX: "^GSPC", IXIC: "^IXIC", NDX: "^NDX", NAS100: "^NDX", NASDAQ: "^IXIC", DJI: "^DJI", GDAXI: "^GDAXI", FTSE: "^FTSE", N225: "^N225", HSI: "^HSI", OBX: "OBX.OL", OSEBX: "^OSEBX" };
  
// Use OANDA CFDs for indices to bypass TradingView's iframe embedding restrictions
  const tvIndices = { 
    SPX: "OANDA:SPX500USD", 
    IXIC: "OANDA:NAS100USD", 
    NDX: "OANDA:NAS100USD", 
    NAS100: "OANDA:NAS100USD", 
    NASDAQ: "OANDA:NAS100USD", 
    DJI: "OANDA:US30USD", 
    GDAXI: "OANDA:DE40EUR", 
    FTSE: "OANDA:UK100GBP", 
    N225: "OANDA:JP225USD", 
    HSI: "OANDA:HK33HKD", 
    OBX: "OSL:OBX", 
    OSEBX: "OSL:OSEBX" 
  };

  // Check if it's an index by asset class OR by checking the map directly
  if (state.assetClass === "indices" || indMap[safeTicker]) {
    yahooSymbol = indMap[safeTicker] || safeTicker;
    fullSymbol = tvIndices[safeTicker] || safeTicker;
  }

  // 2. Standard Routing for Everything Else
  else if (state.assetClass === "forex") {
    fullSymbol = `FX:${safeTicker}`;
    yahooSymbol = `${safeTicker}=X`;
  } else if (state.assetClass === "crypto") {
    const cleanCoin = safeTicker.replace("-USD", "").replace("USD", "").replace("USDT", "");
    fullSymbol = `BINANCE:${cleanCoin}USDT`;
    yahooSymbol = `${safeTicker.replace("-USD", "").replace("USD", "")}-USD`;
  } else if (state.assetClass === "commodities") {
    const tvComm = { GOLD: "TVC:GOLD", SILVER: "TVC:SILVER", USOIL: "TVC:USOIL", UKOIL: "TVC:UKOIL", NATGAS: "PEPPERSTONE:NATGAS", COPPER: "PEPPERSTONE:COPPER" };
    fullSymbol = tvComm[safeTicker] || `PEPPERSTONE:${safeTicker}`;
    const commMap = { GOLD: "GC=F", SILVER: "SI=F", USOIL: "CL=F", UKOIL: "BZ=F", NATGAS: "NG=F", COPPER: "HG=F" };
    yahooSymbol = commMap[safeTicker] || safeTicker;
  } else {
    if (state.marketPrefix === "SSE") { fullSymbol = `SSE:${safeTicker}`; yahooSymbol += ".SS"; }
    else if (["EPA", "AMS", "EBR", "ELI"].includes(state.marketPrefix)) {
      fullSymbol = `EURONEXT:${safeTicker}`; 
      if (state.marketPrefix === "EPA") yahooSymbol += ".PA";
      else if (state.marketPrefix === "AMS") yahooSymbol += ".AS";
      else if (state.marketPrefix === "EBR") yahooSymbol += ".BR";
      else if (state.marketPrefix === "ELI") yahooSymbol += ".LS";
    } else if (state.marketPrefix === "OSE") { fullSymbol = `OSL:${safeTicker}`; yahooSymbol += ".OL"; }
    else if (["NASDAQ", "NYSE", "DJI"].includes(state.marketPrefix)) { fullSymbol = `PEPPERSTONE:${safeTicker}`; }
    else if (state.marketPrefix === "XETR") { fullSymbol = `XETR:${safeTicker}`; yahooSymbol += ".DE"; }
    else if (state.marketPrefix === "OMXSTO") { fullSymbol = `OMXSTO:${safeTicker.replace("-", "_")}`; yahooSymbol += ".ST"; }
    else if (state.marketPrefix === "OMXC") { fullSymbol = `OMXCOP:${safeTicker.replace("-", "_")}`; yahooSymbol += ".CO"; }
    else { fullSymbol = `PEPPERSTONE:${safeTicker}`; }
  }
  // Web version: tell the page which symbol is shown (opens the big chart there)
  if (typeof window.TP_onSymbol === "function") window.TP_onSymbol(fullSymbol);
  const badgeEl = document.getElementById("chart-title-badge");
  const yahooLink = document.getElementById("yahoo-chart-link");

  if (yahooLink) {
    yahooLink.href = `https://finance.yahoo.com/quote/${encodeURIComponent(yahooSymbol)}`;
    yahooLink.textContent = rawTicker;
    yahooLink.style.color = "#2962ff";
  }

  if (badgeEl) {
    badgeEl.style.display = "inline-flex";
    badgeEl.style.alignItems = "center";
    badgeEl.style.lineHeight = "normal";
    badgeEl.style.fontSize = "13px";
    badgeEl.style.textDecoration = "none";
    badgeEl.href = `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(fullSymbol)}`;

    let initialName = (STOCK_METADATA[rawTicker] && STOCK_METADATA[rawTicker].fullName) ? STOCK_METADATA[rawTicker].fullName : rawTicker;
    initialName = initialName.length > 20 ? initialName.substring(0, 20) + ".." : initialName;
    badgeEl.innerHTML = `${initialName}`;

    fetchCompanyName(rawTicker).then(companyName => {
      if (badgeEl) {
        const truncatedName = companyName.length > 20 ? companyName.substring(0, 20) + ".." : companyName;
        badgeEl.innerHTML = `${truncatedName}`;
      }
    });
  }

  let rightWrapper = document.getElementById("header-right-wrapper");
  if (!rightWrapper && yahooLink && yahooLink.parentNode) {
    rightWrapper = document.createElement("div");
    rightWrapper.id = "header-right-wrapper";
    rightWrapper.style.display = "flex";
    rightWrapper.style.alignItems = "center";
    rightWrapper.style.gap = "12px";
    yahooLink.parentNode.insertBefore(rightWrapper, yahooLink);
    rightWrapper.appendChild(yahooLink);
  }

  let priceSpan = document.getElementById("header-live-price");
  if (!priceSpan && rightWrapper) {
    priceSpan = document.createElement("span");
    priceSpan.id = "header-live-price";
    priceSpan.style.fontWeight = "bold";
    priceSpan.style.fontSize = "13px";
    rightWrapper.insertBefore(priceSpan, yahooLink);
  }

  if (priceSpan) {
    priceSpan.textContent = "...";
    priceSpan.style.color = "#848e9c";
  }

  updateActiveStockPrice();

  // Clean up the old chart instances
  if (activeChartInstance) {
    activeChartInstance.remove();
    activeChartInstance = null;
  }
  if (window.chartResizeObserver) {
    window.chartResizeObserver.disconnect();
    window.chartResizeObserver = null;
  }
  container.innerHTML = "";
  activeLastCandle = null; 

  // ==========================================
  // ADVANCED VIEW (TRADINGVIEW IFRAME)
  // ==========================================
  const isStreamingConnected = window.activeWebSocket && window.activeWebSocket.readyState === WebSocket.OPEN;
  const isEuropeanStock = ["OSE", "OMXSTO", "OMXC", "EPA", "AMS", "EBR", "ELI", "XETR"].includes(state.marketPrefix);

  // US stocks: STD button shows the Lightweight chart even without a live stream (live ticks are added when the stream connects)
  const isUSStock = (!state.assetClass || state.assetClass === "stocks") && ["NASDAQ", "NYSE", "DJI"].includes(state.marketPrefix);

  if (state.chartViewMode === "season" || (!isStreamingConnected && !isEuropeanStock && !isUSStock)) {
    const isLight = state.theme === "light";
    let themeParam = isLight ? "light" : "dark";
    let bgCol = isLight ? "#ffffff" : "#131722";
    let gridCol = isLight ? "rgba(242, 242, 242, 0.8)" : "rgba(242, 242, 242, 0.2)";

    let advInterval = "D";
    let advRange = "12M";

    if (state.chartTimeframe === "1D") { advInterval = "1"; advRange = "1D"; }
    else if (state.chartTimeframe === "1M") { advInterval = "60"; advRange = "1M"; }
    else if (state.chartTimeframe === "3M") { advInterval = "D"; advRange = "3M"; }
    else if (state.chartTimeframe === "1Y") { advInterval = "D"; advRange = "12M"; }
    else if (state.chartTimeframe === "5Y") { advInterval = "W"; advRange = "60M"; }
    else if (state.chartTimeframe === "ALL") { advInterval = "M"; advRange = "ALL"; }

    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Oslo";

// Support multi-indicator stacking with specific parameter inputs
    let activeStudies = [];
    const selected = Array.isArray(state.userIndicators) ? state.userIndicators : ["EMA50"];

    if (selected.includes("EMA50")) {
      activeStudies.push({
        id: "MASimple@tv-basicstudies",
        inputs: { length: 50, exponential: true }
      });
    }
    if (selected.includes("EMA15")) {
      activeStudies.push({
        id: "MASimple@tv-basicstudies",
        inputs: { length: 15, exponential: true }
      });
    }
    if (selected.includes("BB")) {
      activeStudies.push({
        id: "BB@tv-basicstudies",
        inputs: { length: 20, mult: 2 }
      });
    }
    if (selected.includes("RSI")) {
      activeStudies.push("RSI@tv-basicstudies");
    }
    if (selected.includes("MACD")) {
      activeStudies.push("MACD@tv-basicstudies");
    }
  
    const advConfig = {
      width: "100%",
      height: "100%",
      symbol: fullSymbol,
      interval: advInterval,
      range: advRange,
      theme: themeParam,
      style: "1",
      locale: state.lang || "en",
      enable_publishing: false,
      backgroundColor: bgCol,
      gridColor: gridCol,
      hide_legend: false,
      save_image: false,
      timezone: localTz,
      studies: activeStudies,
      overrides: {
        "paneProperties.scalesProperties.showHighLowPriceLabels": true,
        "paneProperties.scalesProperties.showSymbolLabels": true
      }
    };

    const hashConfig = encodeURIComponent(JSON.stringify(advConfig));
    const iframe = document.createElement("iframe");
    iframe.src = `https://s.tradingview.com/embed-widget/advanced-chart/?locale=${state.lang || "en"}#${hashConfig}`;
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";
    iframe.style.display = "block";
    iframe.style.backgroundColor = bgCol;
    container.appendChild(iframe);
    return; 
  }

// ==========================================
  // STANDARD VIEW (LIGHTWEIGHT CHARTS)
  // ==========================================
  let fetchInterval = "1d";
  let fetchRange = "3mo";
  let showTime = false;

  if (state.chartTimeframe === "1D") { fetchInterval = "5m"; fetchRange = "1d"; showTime = true; }
  else if (state.chartTimeframe === "1M") { fetchInterval = "1h"; fetchRange = "1mo"; showTime = true; }
  else if (state.chartTimeframe === "3M") { fetchInterval = "1d"; fetchRange = "3mo"; }
  else if (state.chartTimeframe === "1Y") { fetchInterval = "1d"; fetchRange = "1y"; }
  else if (state.chartTimeframe === "5Y") { fetchInterval = "1wk"; fetchRange = "5y"; }
  else if (state.chartTimeframe === "ALL") { fetchInterval = "1mo"; fetchRange = "max"; }

  // WORKAROUND: Yahoo Finance is missing daily (1d) historical EOD data for the OBX.OL index, 
  // but their intraday database is intact. We force the 3M and 1Y charts to use 1-hour 
  // intervals so the history draws perfectly using intraday data instead.
  if (yahooSymbol === "OBX.OL" && (state.chartTimeframe === "3M" || state.chartTimeframe === "1Y")) {
    fetchInterval = "1h";
  }

 // --- STABLE CONTAINER GUARD: Stop cross-rendering and DOM destruction ---
  const existingIframe = container.querySelector("iframe");
  const existingCanvas = container.querySelector("div");

  // 1. If Advanced Mode (iframe) is active and already mounted, do not tear down
  if (state.chartViewMode === "season" && existingIframe) {
    return;
  }

  // 2. If Lightweight Mode (canvas) is active and already mounted, update price in-place only
  if (state.chartViewMode !== "season" && activeChartInstance && existingCanvas) {
    if (activeCandleSeries && activeLastCandle) {
      const currentList = getCurrentStocks();
      const rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
      fetchStockPriceData(rawTicker).then(liveData => {
        if (liveData && liveData.price && activeLastCandle) {
          if (activeLastCandle.close !== liveData.price) {
            activeLastCandle.high = Math.max(activeLastCandle.high, liveData.price);
            activeLastCandle.low = Math.min(activeLastCandle.low, liveData.price);
            activeLastCandle.close = liveData.price;
            activeCandleSeries.update(activeLastCandle);
          }
        }
      });
    }
    return; // Hard exit — prevents container.innerHTML = "" from firing
  }

  // --- HARD RESET: Only executes when explicitly switching view modes or tickers ---
  if (activeChartInstance) {
    activeChartInstance.remove();
    activeChartInstance = null;
  }
  if (window.chartResizeObserver) {
    window.chartResizeObserver.disconnect();
    window.chartResizeObserver = null;
  }
  container.innerHTML = "";
  activeLastCandle = null;

  const isLight = state.theme === "light";

  container.style.display = "block";
  container.style.position = "relative";
  container.style.height = (state.chartHeight || 320) + "px";

  const chartWrapper = document.createElement("div");
  chartWrapper.style.position = "absolute";
  chartWrapper.style.top = "0";
  chartWrapper.style.left = "0";
  chartWrapper.style.width = "100%";
  chartWrapper.style.height = "100%";
  container.appendChild(chartWrapper);
  

  activeChartInstance = LightweightCharts.createChart(chartWrapper, {
    layout: {
      background: { color: isLight ? '#ffffff' : '#131722' },
      textColor: isLight ? '#131722' : '#d1d4dc',
    },
    grid: {
      vertLines: { color: isLight ? 'rgba(42, 46, 57, 0.06)' : 'rgba(242, 242, 242, 0.06)' },
      horzLines: { color: isLight ? 'rgba(42, 46, 57, 0.06)' : 'rgba(242, 242, 242, 0.06)' },
    },
    localization: {
      timeFormatter: (time) => {
        const d = new Date(time * 1000);
        return showTime 
          ? d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) 
          : d.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
      }
    },
    timeScale: {
      timeVisible: showTime,
      secondsVisible: false,
      rightOffset: 8,
      tickMarkFormatter: (time, tickMarkType, locale) => {
        const d = new Date(time * 1000);
        // tickMarkType Enum: 0=Year, 1=Month, 2=Day, 3=Time, 4=TimeWithSeconds
        if (tickMarkType === 0) return d.getFullYear().toString();
        if (tickMarkType === 1) return d.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
        if (tickMarkType === 2) return d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
        return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
      }
    }
  });

  window.chartResizeObserver = new ResizeObserver(entries => {
    if (entries.length === 0 || entries[0].target !== chartWrapper) { return; }
    const newRect = entries[0].contentRect;
    if (newRect.width > 0 && newRect.height > 0) {
        activeChartInstance.resize(newRect.width, newRect.height);
    }
  });
  window.chartResizeObserver.observe(chartWrapper);

  activeCandleSeries = activeChartInstance.addSeries(LightweightCharts.CandlestickSeries, {
    upColor: '#22ab94',
    downColor: '#f7525f',
    borderVisible: false,
    wickUpColor: '#22ab94',
    wickDownColor: '#f7525f'
  });

  chartWrapper.addEventListener("dblclick", () => {
    if (activeChartInstance) {
      activeChartInstance.timeScale().fitContent();
    }
  });

const chartForThisRender = activeChartInstance;
(async () => {
  let bars = await fetchHistoricalOHLC(yahooSymbol, fetchInterval, fetchRange);
  if (bars.length === 0 && state.chartTimeframe === "1D") {
    // Market closed (weekend/holiday): Yahoo returns nothing for a 1-day range, so show the latest session from the last 5 days
    const wider = await fetchHistoricalOHLC(yahooSymbol, fetchInterval, "5d");
    if (wider.length) { const lastT = wider[wider.length - 1].time; bars = wider.filter(b => b.time > lastT - 86400); }
  }
  return bars;
})().then(async chartData => {
    if (activeChartInstance !== chartForThisRender) return; // chart was rebuilt while loading -> drop stale result
    if (chartData.length > 0) {
      activeCandleSeries.setData(chartData);
      activeChartInstance.timeScale().fitContent();

      // Calculate the High and Low of the loaded timeframe
      let periodHigh = -Infinity;
      let periodLow = Infinity;
      chartData.forEach(candle => {
        if (candle.high > periodHigh) periodHigh = candle.high;
        if (candle.low < periodLow) periodLow = candle.low;
      });

      // Draw the High Line
      const highLine = activeCandleSeries.createPriceLine({
        price: periodHigh,
        color: '#22ab94',
        lineWidth: 1,
        lineStyle: 3, // Dotted line
        axisLabelVisible: true,
        title: 'H'
      });

      // Draw the Low Line
      const lowLine = activeCandleSeries.createPriceLine({
        price: periodLow,
        color: '#f7525f',
        lineWidth: 1,
        lineStyle: 3, // Dotted line
        axisLabelVisible: true,
        title: 'L'
      });

      
      // --- ADD 50 EMA INDICATOR HERE ---
      function calculateEMA(data, period) {
        if (data.length < period) return [];
        const k = 2 / (period + 1);
        const emaData = [];
        
        let sum = 0;
        for (let i = 0; i < period; i++) {
          sum += data[i].close;
        }
        let prevEMA = sum / period;
        emaData.push({ time: data[period - 1].time, value: prevEMA });

        for (let i = period; i < data.length; i++) {
          const currentClose = data[i].close;
          const currentEMA = (currentClose * k) + (prevEMA * (1 - k));
          emaData.push({ time: data[i].time, value: currentEMA });
          prevEMA = currentEMA;
        }
        return emaData;
      }

       const emaSeries = activeChartInstance.addSeries(LightweightCharts.LineSeries, {
        color: '#f39c12',
        lineWidth: 1,
        lastValueVisible: false,
        priceLineVisible: false,
        crosshairMarkerVisible: false // Keeps the crosshair focused entirely on the candles
      });

      const emaValues = calculateEMA(chartData, 50);
      emaSeries.setData(emaValues);
      // ---------------------------------

      // --- LAZY-LOAD OLDER HISTORY ---
      const chartAtStart = activeChartInstance;
      let allBars = chartData;
      let loadingOlder = false;
      let noMoreHistory = false;
      const SPAN_DAYS = { "5m": 30, "1h": 180, "1d": 730, "1wk": 1825, "1mo": 3650 };

      async function loadOlder() {
        if (loadingOlder || noMoreHistory) return;
        loadingOlder = true;
        try {
          const period2 = allBars[0].time - 1;
          const period1 = period2 - (SPAN_DAYS[fetchInterval] || 730) * 86400;
          const older = await fetchHistoricalOHLCBetween(yahooSymbol, fetchInterval, period1, period2);
          if (activeChartInstance !== chartAtStart) return; // chart was replaced while fetching
          const fresh = older.filter(b => b.time < allBars[0].time);
          if (fresh.length === 0) {
            noMoreHistory = true; // provider has nothing older (e.g. intraday limits)
          } else {
            allBars = fresh.concat(allBars); // keeps the same live-candle object
            activeCandleSeries.setData(allBars);
            emaSeries.setData(calculateEMA(allBars, 50));
          }
        } finally {
          loadingOlder = false;
        }
      }

      chartAtStart.timeScale().subscribeVisibleLogicalRangeChange(range => {
        if (range && range.from < 15) loadOlder();
      });
      // ---------------------------------

      // Fetch the initial live price from Yahoo as a baseline
      const liveData = await fetchStockPriceData(rawTicker);
      if (liveData && liveData.price) {
        window.activePreviousClose = liveData.price - liveData.change;

        activeLastCandle = chartData[chartData.length - 1]; 
        activeLastCandle.high = Math.max(activeLastCandle.high, liveData.price);
        activeLastCandle.low = Math.min(activeLastCandle.low, liveData.price);
        activeLastCandle.close = liveData.price;
        activeCandleSeries.update(activeLastCandle);

        if (liveData.price > periodHigh) highLine.applyOptions({ price: liveData.price });
        if (liveData.price < periodLow) lowLine.applyOptions({ price: liveData.price });
      }

      
    } else {
      chartWrapper.innerHTML = `<div style="padding:20px; text-align:center; color:#666;">No real-time data available for ${yahooSymbol}</div>`;
    }
  });
}

function renderTradingViewFinancials() {
  const container = document.getElementById("tradingview-financials-container");
  if (!container) return;
  container.innerHTML = "";

  const currentList = getCurrentStocks();
  let rawTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
  
  if (rawTicker.includes(":")) {
    rawTicker = rawTicker.split(":")[1];
  }

// Stop non-stocks from requesting invalid Financials data and throwing NASDAQ: errors
  if (state.assetClass && state.assetClass !== "stocks") {
    container.innerHTML = `<div style="padding: 20px; text-align: center; color: #848e9c;">Financial data is only available for stocks.</div>`;
    return;
  }

  // Financials widget explicitly requires primary exchange prefixes to load fundamental data
  let fullSymbol = rawTicker;
  if (state.marketPrefix === "SSE") { 
    fullSymbol = `SSE:${rawTicker}`;
  }
  else if (["EPA", "AMS", "EBR", "ELI"].includes(state.marketPrefix)) {
    fullSymbol = `EURONEXT:${rawTicker}`;
  }
  else if (state.marketPrefix === "OSE") { 
    fullSymbol = `OSL:${rawTicker}`;
  }
  else if (state.marketPrefix === "NYSE") { 
    fullSymbol = `NYSE:${rawTicker}`;
  }
  else if (state.marketPrefix === "DJI") { 
    const nasdaqDowTickers = ["MSFT", "AAPL", "AMZN", "CSCO", "INTC", "CRM"];
    fullSymbol = nasdaqDowTickers.includes(rawTicker) ? `NASDAQ:${rawTicker}` : `NYSE:${rawTicker}`;
  }
  else if (state.marketPrefix === "XETR") { 
    fullSymbol = `XETR:${rawTicker}`;
  }
  else if (state.marketPrefix === "OMXSTO") { 
    fullSymbol = `OMXSTO:${rawTicker.replace("-", "_")}`;
  }
  else if (state.marketPrefix === "OMXC") { 
    fullSymbol = `OMXCOP:${rawTicker.replace("-", "_")}`;
  }
  else {
    fullSymbol = `NASDAQ:${rawTicker}`;
  }

  const themeParam = state.theme === "light" ? "light" : "dark";
  const bgCol = state.theme === "light" ? "#ffffff" : "#131722";

  const config = {
    symbol: fullSymbol,
    colorTheme: themeParam,
    displayMode: "regular",
    isTransparent: false,
    locale: state.lang || "en",
    width: "100%",
    height: "100%"
  };

  const hashConfig = encodeURIComponent(JSON.stringify(config));
  const iframeUrl = `https://s.tradingview.com/embed-widget/financials/?locale=${state.lang || "en"}#${hashConfig}`;

  const iframe = document.createElement("iframe");
  iframe.src = iframeUrl;
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "none";
  iframe.style.backgroundColor = bgCol;
  
  container.appendChild(iframe);
}

function renderTradingViewMarkets() {
  const container = document.getElementById("tradingview-markets-container");
  if (!container) return;
  container.innerHTML = "";

  const themeParam = state.theme === "light" ? "light" : "dark";
  const bgCol = state.theme === "light" ? "#ffffff" : "#131722";

  let marketCode = "america";
  let defaultExchange = "US";
  
  if (state.marketPrefix === "XETR") { 
    marketCode = "germany"; 
    defaultExchange = "XETR"; 
  } else if (state.marketPrefix === "OMXSTO") { 
    marketCode = "sweden"; 
    defaultExchange = "OMXSTO";
  } else if (state.marketPrefix === "OMXC") { 
    marketCode = "denmark"; defaultExchange = "OMXCOP"; 
  } else if (state.marketPrefix === "EPA") { 
    marketCode = "france"; defaultExchange = "EURONEXT"; 
  } else if (state.marketPrefix === "AMS") { 
    marketCode = "netherlands"; defaultExchange = "EURONEXT"; 
  } else if (state.marketPrefix === "EBR") { 
    marketCode = "belgium"; defaultExchange = "EURONEXT"; 
  } else if (state.marketPrefix === "ELI") { 
    marketCode = "portugal"; defaultExchange = "EURONEXT"; 
  } else if (state.marketPrefix === "SSE") { 
    marketCode = "china"; 
    defaultExchange = "SSE"; 
  } else if (state.marketPrefix === "OSE") {
    marketCode = "norway";
    defaultExchange = "OSL";
  }

  container.style.overflowY = "auto";
  container.style.overflowX = "hidden";
  container.style.backgroundColor = bgCol;

  const config = {
    colorTheme: themeParam,
    isTransparent: true,
    locale: state.lang || "en",
    width: "100%",
    height: "100%",
    mode: "market-movers",
    showChart: false,
    showSymbolLogo: true,
    showFloatingTooltip: false,
    market: marketCode,
    exchange: defaultExchange
  };

  const hashConfig = encodeURIComponent(JSON.stringify(config));
  const iframeUrl = `https://s.tradingview.com/embed-widget/market-overview/?locale=${state.lang || "en"}#${hashConfig}`;

  const iframe = document.createElement("iframe");
  iframe.src = iframeUrl;
  iframe.style.width = "100%";
  iframe.style.height = "750px";
  iframe.style.border = "none";
  iframe.style.display = "block";
  
  container.appendChild(iframe);
}

// Yahoo symbol for a stock ticker on the given market (e.g. "MC" on EPA -> "MC.PA")
function toYahooStockSymbol(raw, prefix) {
  const suffixes = { SSE: ".SS", EPA: ".PA", AMS: ".AS", EBR: ".BR", ELI: ".LS", OSE: ".OL", XETR: ".DE", OMXSTO: ".ST", OMXC: ".CO" };
  if (prefix === "OMXSTO" || prefix === "OMXC") return `${raw.replace("_", "-")}${suffixes[prefix]}`;
  if (suffixes[prefix]) return raw + suffixes[prefix];
  return raw.trim().toUpperCase();
}

// Bulk price fetch via Yahoo v8 spark: chunks of 20 (Yahoo's max), 14 chunks at a time. range "6mo" also returns daily closes
async function bulkFetchQuotes(querySymbols, yahooSymbolMap, range = "1d") {
  const priceResults = [];
  const CHUNK_SIZE = 20;   // Yahoo rejects more than 20 symbols per request
  const PARALLEL = 14;     // how many requests run at the same time

  const fetchChunk = async (symbols) => {
    try {
      const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/spark?symbols=${encodeURIComponent(symbols.join(','))}&range=${range}&interval=1d`);
      if (!res.ok) return;
      const data = await res.json();
      // v8 spark returns { SYMBOL: { close: [...], chartPreviousClose, ... }, ... }
      Object.values(data || {}).forEach(r => {
        // Last real price: today's bar is null until the market opens
        const price = (r?.close || []).filter(c => c > 0).pop();
        if (price > 0) {
          const prev = r.chartPreviousClose || r.previousClose;
          let change = 0;
          let pct = 0;

          if (prev && prev > 0) {
            change = price - prev;
            pct = (change / prev) * 100;
          }

          priceResults.push({
            ticker: yahooSymbolMap.get(r.symbol) || r.symbol,
            yahooSym: r.symbol,
            price: price,
            pct: pct,
            change: change,
            closes: range === "1d" ? undefined : r.close
          });
        }
      });
    } catch (err) {
      console.warn("Bulk chunk fetch failed", err);
    }
  };

  const chunks = [];
  for (let i = 0; i < querySymbols.length; i += CHUNK_SIZE) {
    chunks.push(querySymbols.slice(i, i + CHUNK_SIZE));
  }

  for (let i = 0; i < chunks.length; i += PARALLEL) {
    await Promise.all(chunks.slice(i, i + PARALLEL).map(fetchChunk));

    // Tiny pause between groups to keep Yahoo's rate limiter happy
    if (i + PARALLEL < chunks.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  return priceResults;
}

// --- Momentum Scan: multi-factor stock pick over FULL_INDICES ---
// Stage 1 (whole list, Yahoo spark 6mo): 6-month trend, 50-day average, today's move.
// Stage 2 (shortlist, Yahoo quoteSummary): insider buying, famous investors, last quarter, dividend.
// Stage 3 (best 8, in fetchAndRenderNews): news headline sentiment.
const TIP_FULL_SCAN_TTL = 30 * 60 * 1000; // reuse a full-list scan for 30 minutes
const TIP_CANDIDATES = 8;                 // best-scored stocks passed on to news scoring
const TIP_SHORTLIST_TREND = 20;           // strongest 6-month trends checked for fundamentals
const TIP_SHORTLIST_TODAY = 10;           // biggest gainers today checked for fundamentals
// Size rules, used unless "Include small caps" is on (amounts in USD)
const TIP_MIN_MARKET_CAP = 300e6;         // smaller companies are skipped
const TIP_MIN_DOLLAR_VOLUME = 1e6;        // average daily trading below this is too thin
const TIP_SMALL_CAP = 2e9;                // below this, a strong quarter or insider buying is required
// Rough USD rates, only for the size rules above
const TIP_USD_RATES = { USD: 1, EUR: 1.1, GBP: 1.3, GBp: 0.013, CHF: 1.15, NOK: 0.09, SEK: 0.095, DKK: 0.15, CNY: 0.14, HKD: 0.13, JPY: 0.0068 };
const TIP_SMA_DAYS = 50;                  // uptrend = last close above the 50-day average
const TIP_MIN_PRICE = 1;                  // skip penny stocks, their % moves are mostly noise
const TIP_MAX_PCT = 30;                   // bigger daily moves are mostly splits or bad data
const TIP_MAX_6M = 300;                   // bigger 6-month moves are mostly splits or bad data

// Well-known investors, matched against the names in Yahoo's top-10 institutional holders
const FAMOUS_INVESTORS = [
  "Berkshire Hathaway", "Pershing Square", "Scion Asset", "Baupost", "Appaloosa", "Third Point", "Greenlight",
  "Oaktree", "Icahn", "Elliott", "ValueAct", "Trian", "Starboard", "Tiger Global", "Coatue", "Lone Pine",
  "Viking Global", "Akre", "Markel", "Ruane", "Fairholme", "Gotham", "Pabrai", "Himalaya", "Duquesne",
  "Soros", "Dodge & Cox", "Tweedy", "Southeastern Asset", "Davis Selected",
  "First Eagle", "Harris Associates", "Polen", "Fundsmith", "Lindsell Train", "Giverny", "Semper Augustus",
  "Yacktman", "Cantillon", "Egerton", "Maverick", "D1 Capital", "Altimeter", "Durable Capital", "Jana Partners",
  "Weitz", "Abrams", "Lyrical", "Greenhaven", "Fairfax", "Wedgewood", "Daily Journal", "Ariel Investments"
];

let tipScanCache = {};                    // { [marketPrefix]: { time, picks: [{ ticker, ret6m, points, reasons }] } }
let tipScanCacheLoaded = false;
let tipScanInFlight = {};
let yahooCrumb = null;

// quoteSummary with the crumb fetched once and reused
async function fetchQuoteSummary(yahooSym, modules) {
  const base = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(yahooSym)}?modules=${modules}`;
  let res = await fetch(yahooCrumb ? `${base}&crumb=${encodeURIComponent(yahooCrumb)}` : base);
  if (!res.ok) {
    const crumbRes = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb').catch(() => {});
    if (crumbRes && crumbRes.ok) {
      yahooCrumb = await crumbRes.text();
      res = await fetch(`${base}&crumb=${encodeURIComponent(yahooCrumb)}`);
    }
  }
  if (!res.ok) return null;
  const data = await res.json();
  return data?.quoteSummary?.result?.[0] || null;
}

// Stage 1: stocks above their 50-day average, with today's move and 6-month return
async function scanPriceTrends(prefix, tickers) {
  const yahooSymbolMap = new Map();
  const querySymbols = [];
  tickers.forEach(raw => {
    const yahooSym = toYahooStockSymbol(raw, prefix);
    yahooSymbolMap.set(yahooSym, raw);
    querySymbols.push(yahooSym);
  });

  const quotes = await bulkFetchQuotes(querySymbols, yahooSymbolMap, "6mo");
  const trends = [];
  quotes.forEach(q => {
    const closes = (q.closes || []).filter(c => c > 0);
    if (closes.length < TIP_SMA_DAYS) return;
    const price = closes[closes.length - 1];
    const dayPct = (price / closes[closes.length - 2] - 1) * 100;
    const ret6m = (price / closes[0] - 1) * 100;
    const sma = closes.slice(-TIP_SMA_DAYS).reduce((sum, c) => sum + c, 0) / TIP_SMA_DAYS;
    if (price < TIP_MIN_PRICE || price <= sma || dayPct > TIP_MAX_PCT || ret6m > TIP_MAX_6M) return;

    // Steadiness: 6-month return relative to daily swings, so smooth uptrends rank above wild spikes
    const dailyMoves = closes.slice(1).map((c, i) => c / closes[i] - 1);
    const mean = dailyMoves.reduce((sum, m) => sum + m, 0) / dailyMoves.length;
    const dailyVol = Math.sqrt(dailyMoves.reduce((sum, m) => sum + (m - mean) ** 2, 0) / dailyMoves.length);
    const steadiness = dailyVol > 0 ? ret6m / (dailyVol * 100 * Math.sqrt(dailyMoves.length)) : 0;

    trends.push({ ticker: q.ticker, yahooSym: q.yahooSym, dayPct, ret6m, steadiness });
  });
  return trends;
}

// Points and reasons from price trend and fundamentals (quoteSummary may be null outside the US or on errors).
// Returns null when the stock fails the size rules (skipped unless includeSmallCaps).
function scoreTipFactors(s, qs, includeSmallCaps) {
  let points = 0;
  const reasons = [];
  const fmtPct = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(0)}%`;

  // Steady +20..100% earns most; huge runs have usually made their move already
  let trendPoints = 0;
  if (s.ret6m >= 20 && s.ret6m <= 100) trendPoints = 2;
  else if (s.ret6m >= 10 && s.ret6m <= 150) trendPoints = 1;
  if (trendPoints > 0) { points += trendPoints; reasons.push({ key: "trend", value: fmtPct(s.ret6m) }); }

  if (s.dayPct >= 3) { points += 1; reasons.push({ key: "today", value: `+${s.dayPct.toFixed(1)}%` }); }

  let insiderBuying = false;
  let strongQuarter = false;

  if (qs) {
    const insiders = qs.netSharePurchaseActivity || {};
    if ((insiders.buyInfoCount?.raw || 0) > (insiders.sellInfoCount?.raw || 0) && (insiders.netInfoShares?.raw || 0) > 0) {
      insiderBuying = true;
      points += 2;
      reasons.push({ key: "insider" });
    }

    const holders = (qs.institutionOwnership?.ownershipList || []).map(o => o.organization || "");
    const famous = FAMOUS_INVESTORS.find(name => holders.some(h => h.toLowerCase().includes(name.toLowerCase())));
    if (famous) { points += 2; reasons.push({ key: "famous", value: famous }); }

    const fin = qs.financialData || {};
    const lastQuarter = (qs.earningsHistory?.history || []).slice(-1)[0] || {};
    let quarterHits = 0;
    if ((fin.earningsGrowth?.raw || 0) >= 0.10) quarterHits++;
    if ((fin.revenueGrowth?.raw || 0) >= 0.05) quarterHits++;
    if ((lastQuarter.surprisePercent?.raw || 0) > 0) quarterHits++;
    if (quarterHits >= 2) { strongQuarter = true; points += 2; reasons.push({ key: "quarter" }); }
    else if (quarterHits === 1) points += 1;

    const detail = qs.summaryDetail || {};
    const divYield = detail.dividendYield?.raw || detail.trailingAnnualDividendYield?.raw || 0;
    // Above ~12% the dividend is usually at risk of a cut, so it earns nothing
    if (divYield >= 0.03 && divYield <= 0.12) { points += 1; reasons.push({ key: "dividend", value: `${(divYield * 100).toFixed(1)}%` }); }
  }

  if (!includeSmallCaps) {
    // Unknown size counts as too small: without the data the rules can't be checked
    const detail = qs?.summaryDetail || {};
    const usdRate = TIP_USD_RATES[detail.currency] ?? 1;
    const marketCap = (detail.marketCap?.raw || 0) * usdRate;
    const dollarVolume = (detail.averageVolume?.raw || 0) * (detail.previousClose?.raw || 0) * usdRate;
    if (marketCap < TIP_MIN_MARKET_CAP || dollarVolume < TIP_MIN_DOLLAR_VOLUME) return null;
    if (marketCap < TIP_SMALL_CAP && !strongQuarter && !insiderBuying) return null;
  }

  return { points, reasons };
}

// Stages 1 + 2 for one list of tickers -> best TIP_CANDIDATES picks
async function scanTipPicks(prefix, tickers, includeSmallCaps) {
  const trends = await scanPriceTrends(prefix, tickers);

  // Small caps on: biggest 6-month gains. Off: steadiest uptrends, which favours larger companies
  const trendKey = includeSmallCaps ? "ret6m" : "steadiness";
  const byTrend = [...trends].sort((a, b) => b[trendKey] - a[trendKey]).slice(0, TIP_SHORTLIST_TREND);
  const byToday = [...trends].sort((a, b) => b.dayPct - a.dayPct).slice(0, TIP_SHORTLIST_TODAY);
  const shortlist = Array.from(new Map([...byTrend, ...byToday].map(s => [s.yahooSym, s])).values());

  const MODULES = "summaryDetail,financialData,earningsHistory,netSharePurchaseActivity,institutionOwnership";
  const scored = [];
  for (let i = 0; i < shortlist.length; i += 5) {
    await Promise.all(shortlist.slice(i, i + 5).map(async (s) => {
      const qs = await fetchQuoteSummary(s.yahooSym, MODULES).catch(() => null);
      const result = scoreTipFactors(s, qs, includeSmallCaps);
      if (result) scored.push({ ticker: s.ticker, ret6m: s.ret6m, points: result.points, reasons: result.reasons });
    }));
  }

  return scored
    .sort((a, b) => b.points - a.points || b.ret6m - a.ret6m)
    .slice(0, TIP_CANDIDATES);
}

// Full FULL_INDICES scan for one market and mode, cached in memory and chrome.storage; one scan at a time per key
function runFullTipScan(prefix, includeSmallCaps, cacheKey) {
  if (tipScanInFlight[cacheKey]) return tipScanInFlight[cacheKey];

  tipScanInFlight[cacheKey] = scanTipPicks(prefix, FULL_INDICES[prefix], includeSmallCaps)
    .then(async picks => {
      if (picks.length > 0) {
        tipScanCache[cacheKey] = { time: Date.now(), picks };
        await chrome.storage.local.set({ tipScanCache });
      }
      return picks;
    })
    .finally(() => { delete tipScanInFlight[cacheKey]; });

  return tipScanInFlight[cacheKey];
}

// Returns [{ ticker, ret6m, points, reasons }] for the current market, or null if there is no list for it.
// Quick startup batch: when no full scan has been done yet (new users), the small TIP_SCAN_POOLS list
// is scanned first so a tip shows within seconds; the full scan runs in the background
// and re-renders the tip when it finishes.
async function getTipCandidates() {
  const prefix = state.marketPrefix;

  if (!tipScanCacheLoaded) {
    const saved = await chrome.storage.local.get(["tipScanCache"]);
    tipScanCache = saved.tipScanCache || {};
    tipScanCacheLoaded = true;
  }

  const includeSmallCaps = !!state.includeSmallCaps;
  const cacheKey = includeSmallCaps ? `${prefix}:small` : prefix;

  const cached = tipScanCache[cacheKey];
  if (cached?.picks && Date.now() - cached.time < TIP_FULL_SCAN_TTL) return cached.picks;
  if (!FULL_INDICES[prefix] || FULL_INDICES[prefix].length === 0) return null;

  const fullScan = runFullTipScan(prefix, includeSmallCaps, cacheKey);

  // Stale result is fine to show while the fresh scan runs
  if (cached?.picks) return cached.picks;

  fullScan.then(picks => {
    if (picks.length > 0 && state.marketPrefix === prefix && !!state.includeSmallCaps === includeSmallCaps) fetchAndRenderNews();
  });

  return scanTipPicks(prefix, TIP_SCAN_POOLS[prefix] || [], includeSmallCaps);
}

async function renderTradingViewGainers() {
  const container = document.getElementById("tradingview-gainers-container");
  if (!container) return;
  container.innerHTML = "";

  const themeParam = state.theme === "light" ? "light" : "dark";
  const bgCol = state.theme === "light" ? "#ffffff" : "#131722";
  const textCol = state.theme === "light" ? "#131722" : "#d1d4dc";
  const borderCol = state.theme === "light" ? "#e0e3eb" : "#2a2e39";

  container.style.overflowY = "auto";
  container.style.overflowX = "hidden";
  container.style.backgroundColor = bgCol;
  container.style.padding = "6px";
  container.style.boxSizing = "border-box";

  const isNonStock = !!state.assetClass && state.assetClass !== "stocks"; // blank = stocks (web version starts without it)
  let mktName = state.marketPrefix;

  if (isNonStock) {
    const asset = state.assetClass || "stocks";
    mktName = asset.charAt(0).toUpperCase() + asset.slice(1);
  } else {
    const marketNames = {
      NASDAQ: "NASDAQ",
      NYSE: "NYSE",
      DJI: "Dow Jones",
      SSE: "Shanghai",
      EPA: "Euronext Paris",
      AMS: "Euronext Amsterdam",
      EBR: "Euronext Brussels",
      ELI: "Euronext Lisbon",
      OSE: "Oslo Børs",
      XETR: "Xetra Frankfurt",
      OMXSTO: "OMX Stockholm",
      OMXC: "OMX Copenhagen"
    };
    mktName = marketNames[state.marketPrefix] || state.marketPrefix;
  }

  const loadingDiv = document.createElement("div");
  loadingDiv.style.cssText = "color:#848e9c; font-size:10px; text-align:center; padding:15px;";
  loadingDiv.textContent = state.lang === "no" ? `Laster ${mktName} movers (Bulk)...` : `Loading ${mktName} movers (Bulk)...`;
  container.appendChild(loadingDiv);

  let activeTickers = isNonStock ? getCurrentStocks() : (FULL_INDICES[state.marketPrefix] || []);

  if (!activeTickers || activeTickers.length === 0) {
    container.innerHTML = `<div style="color:#848e9c; padding:10px; font-size:10px; text-align:center;">No tickers configured in FULL_INDICES for ${mktName}.</div>`;
    return;
  }

  try {
    // 1. Prepare bulk mapping
    const yahooSymbolMap = new Map();
    const querySymbols = [];

    activeTickers.forEach(raw => {
      let yahooSym = raw;
      if (isNonStock) {
        const indMap = { SPX: "^GSPC", IXIC: "^IXIC", NDX: "^NDX", NASDAQ: "^IXIC", DJI: "^DJI", GDAXI: "^GDAXI", FTSE: "^FTSE", N225: "^N225", HSI: "^HSI", OBX: "OBX.OL", OSEBX: "^OSEBX" };
        if (state.assetClass === "indices" && indMap[raw]) yahooSym = indMap[raw];
        else if (state.assetClass === "forex") yahooSym = `${raw}=X`;
        else if (state.assetClass === "crypto") yahooSym = `${raw.replace("-USD", "").replace("USD", "")}-USD`;
        else if (state.assetClass === "commodities") {
          const commMap = { GOLD: "GC=F", SILVER: "SI=F", USOIL: "CL=F", UKOIL: "BZ=F", NATGAS: "NG=F", COPPER: "HG=F" };
          yahooSym = commMap[raw] || raw;
        }
      } else {
        if (state.marketPrefix === "SSE") yahooSym += ".SS";
        else if (state.marketPrefix === "EPA") yahooSym += ".PA";
        else if (state.marketPrefix === "AMS") yahooSym += ".AS";
        else if (state.marketPrefix === "EBR") yahooSym += ".BR";
        else if (state.marketPrefix === "ELI") yahooSym += ".LS";
        else if (state.marketPrefix === "OSE") yahooSym += ".OL";
        else if (state.marketPrefix === "XETR") yahooSym += ".DE";
        else if (state.marketPrefix === "OMXSTO") yahooSym = `${raw.replace("_", "-")}.ST`;
        else if (state.marketPrefix === "OMXC") yahooSym = `${raw.replace("_", "-")}.CO`;
        else if (["NASDAQ", "NYSE", "DJI"].includes(state.marketPrefix)) yahooSym = raw.trim().toUpperCase();
      }
      
      yahooSymbolMap.set(yahooSym, raw);
      querySymbols.push(yahooSym);
    });
    // 2. Fetch in bulk (chunks of 20, 14 at a time)
    const priceResults = await bulkFetchQuotes(querySymbols, yahooSymbolMap);

    // 3. Process the loaded data locally
    const gainers = priceResults.filter(item => item.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, 50);
    const losers = priceResults.filter(item => item.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, 50);

    container.innerHTML = "";

    const headerDiv = document.createElement("div");
    headerDiv.style.cssText = `display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; padding-bottom:4px; border-bottom:1px solid ${borderCol};`;
    
    const title = document.createElement("div");
    title.style.cssText = `font-weight:bold; font-size:11px; color:${textCol};`;
    title.textContent = `📈 ${mktName} Movers (Top 50)`;

    headerDiv.appendChild(title);
    container.appendChild(headerDiv);

    const gridContainer = document.createElement("div");
    gridContainer.style.cssText = "display:grid; grid-template-columns: 1fr 1fr; gap: 6px; width:100%;";

    function createColumn(titleText, items, isGainer) {
      const colDiv = document.createElement("div");
      colDiv.style.cssText = `background: ${state.theme === "light" ? "#f8f9fa" : "#181c25"}; border: 1px solid ${borderCol}; border-radius: 4px; padding: 4px;`;

      const colHeader = document.createElement("div");
      colHeader.style.cssText = `font-weight: bold; font-size: 10px; margin-bottom: 4px; color: ${isGainer ? "#22ab94" : "#f7525f"}; border-bottom: 1px solid ${borderCol}; padding-bottom: 2px;`;
      colHeader.textContent = `${titleText} (${items.length})`;
      colDiv.appendChild(colHeader);

      const table = document.createElement("table");
      table.style.cssText = "width:100%; border-collapse:collapse; font-size:10px;";

      if (items.length === 0) {
        const emptyTr = document.createElement("tr");
        emptyTr.innerHTML = `<td colspan="2" style="color:#848e9c; text-align:center; padding:4px; font-size:10px;">None</td>`;
        table.appendChild(emptyTr);
      } else {
        items.forEach(item => {
          const tr = document.createElement("tr");
          tr.style.cssText = `border-bottom: 1px solid ${borderCol}; cursor:pointer;`;
          const sign = item.pct >= 0 ? "+" : "";
          const pctColor = item.pct >= 0 ? "#22ab94" : "#f7525f";

          tr.innerHTML = `
            <td style="padding:2px 2px; font-weight:bold; color:${textCol}; font-size:10px; max-width:65px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              <a href="https://finance.yahoo.com/quote/${encodeURIComponent(item.yahooSym)}" target="_blank" style="color:${textCol}; text-decoration:none;" title="Open on Yahoo Finance">${item.ticker} ↗</a>
            </td>
            <td style="padding:2px 2px; text-align:right; font-weight:bold; color:${pctColor}; font-size:10px;">${sign}${item.pct.toFixed(1)}%</td>
          `;
          table.appendChild(tr);
        });
      }

      colDiv.appendChild(table);
      return colDiv;
    }

    gridContainer.appendChild(createColumn(state.lang === "no" ? "🚀 Vinnere" : "🚀 Gainers", gainers, true));
    gridContainer.appendChild(createColumn(state.lang === "no" ? "📉 Tapere" : "📉 Losers", losers, false));

    container.appendChild(gridContainer);
  } catch (e) {
    container.innerHTML = `<div style="color:#f7525f; padding:10px; font-size:10px; text-align:center;">${state.lang === "no" ? "Kunne ikke laste" : "Could not load"} ${mktName} movers.</div>`;
  }
}

function setupAutoRefresh() {
  clearInterval(refreshTimer);
  clearInterval(countdownTimer);
  const countdownEl = document.getElementById("countdown-timer");
  if (!countdownEl) return;

  if (state.refreshInterval <= 0) {
    countdownEl.innerText = "";
    return;
  }

  secondsRemaining = state.refreshInterval;
  countdownEl.innerText = `${secondsRemaining}s`;

  countdownTimer = setInterval(() => {
    secondsRemaining--;
    if (secondsRemaining <= 0) {
      secondsRemaining = state.refreshInterval;
      if (!document.hidden) {
        fetchAndRenderNews({ activeOnly: true });
        checkMarketStatus();
        const streamLive = window.activeWebSocket && window.activeWebSocket.readyState === WebSocket.OPEN;
        if (!streamLive) updateActiveStockPrice();
      }
    }
    countdownEl.innerText = `${secondsRemaining}s`;
  }, 1000);
}

function renderActiveTickerNews() {
  const currentList = getCurrentStocks();
  const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
  
  const titleEl = document.getElementById("active-ticker-feed-title");
  if (titleEl) titleEl.innerText = `${selectedTicker}`;

  const cachedArticles = (state.newsCache && state.newsCache[selectedTicker]) || [];
  cachedArticles.sort((a, b) => b.datetime - a.datetime);
  renderNewsList(cachedArticles);
}

async function fetchAndRenderNews(options = {}) {
  const currentList = getCurrentStocks();
  const selectedTicker = currentList[state.activeTickerIndex] || currentList[0] || "MSFT";
  
  const activeArticles = await fetchSingleStockNews(selectedTicker);
  if (activeArticles && activeArticles.length > 0) {
    activeArticles.sort((a, b) => b.datetime - a.datetime);
    state.newsCache[selectedTicker] = activeArticles;
    renderActiveTickerNews();
  }

  // Timer refresh: active ticker only. The full tip scan (all tickers) runs on ticker/market changes and manual refresh.
  if (options.activeOnly) return;

  // Tip candidates: multi-factor picks from FULL_INDICES (stocks), else a random pick from the curated pool
  const isStocks = !state.assetClass || state.assetClass === "stocks";
  const picks = isStocks ? await getTipCandidates().catch(() => null) : null;
  const pickInfo = new Map((picks || []).map(p => [p.ticker, p]));

  let tipPool;
  if (pickInfo.size > 0) {
    tipPool = [...pickInfo.keys()];
  } else {
    const poolSource = TIP_SCAN_POOLS[state.marketPrefix] || currentList;
    tipPool = [...poolSource].sort(() => 0.5 - Math.random()).slice(0, 8);
  }
  const scanPool = Array.from(new Set([...currentList, ...tipPool]));
  const otherTickers = scanPool.filter(t => t !== selectedTicker);

  // Picks: factor points + news points (-2..+2). Without picks: news score only, as before.
  const tipScore = (raw, articles) => {
    const pick = pickInfo.get(raw);
    if (!pick) return pickInfo.size > 0 ? null : { score: evaluateScore(articles), reasons: [] };
    const reasons = [...pick.reasons];
    let newsPoints = 0;
    if (articles && articles.length > 0) {
      const newsScore = evaluateScore(articles);
      if (newsScore >= 7) { newsPoints = 2; reasons.push({ key: "news" }); }
      else if (newsScore >= 5) newsPoints = 1;
      else if (newsScore <= 1) newsPoints = -2;
    }
    return { score: Math.min(10, Math.max(1, pick.points + newsPoints)), reasons };
  };

  let best = { raw: selectedTicker, ...(tipScore(selectedTicker, activeArticles) || { score: 0, reasons: [] }) };

  const results = await Promise.all(
    otherTickers.map(async (raw) => {
      const articles = await fetchSingleStockNews(raw);
      articles.sort((a, b) => b.datetime - a.datetime);
      state.newsCache[raw] = articles;
      return { raw, ...(tipScore(raw, articles) || { score: 0, reasons: [] }) };
    })
  );

  for (const res of results) {
    if (res.score > best.score) best = res;
  }

  state.stockTip = { symbol: best.raw, score: Math.max(1, best.score), reasons: best.reasons };
  renderStockTipCard();
  saveState();
}

async function fetchCompanyName(ticker) {
  if (STOCK_METADATA[ticker] && STOCK_METADATA[ticker].fullName) {
    return STOCK_METADATA[ticker].fullName;
  }

  let yahooSymbol = ticker;
  if (state.marketPrefix === "SSE") yahooSymbol += ".SS";
  else if (state.marketPrefix === "EPA") yahooSymbol += ".PA";
  else if (state.marketPrefix === "AMS") yahooSymbol += ".AS";
  else if (state.marketPrefix === "EBR") yahooSymbol += ".BR";
  else if (state.marketPrefix === "ELI") yahooSymbol += ".LS";
  else if (state.marketPrefix === "OSE") yahooSymbol += ".OL";
  else if (state.marketPrefix === "XETR") yahooSymbol += ".DE";
  else if (state.marketPrefix === "OMXSTO") yahooSymbol += ".ST";
  else if (state.marketPrefix === "OMXC") yahooSymbol += ".CO";

  const searchUrl = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(yahooSymbol)}&quotesCount=1`;
  
  try {
    const res = await fetch(searchUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.quotes && data.quotes.length > 0) {
        return data.quotes[0].longname || data.quotes[0].shortname || ticker;
      }
    }
  } catch (err) {
    console.warn("Could not fetch company name for", ticker);
  }

  return ticker;
}

async function fetchSingleStockNews(rawTicker) {
  const cleanQueryTicker = rawTicker.replace(".", "");
  const dynamicFullName = await fetchCompanyName(rawTicker);
  
 let exchangeKeyword = "stock";
  let shareKeyword = "stock"; 

  if (state.assetClass === "crypto") {
    exchangeKeyword = "crypto";
    shareKeyword = "coin";
  } else if (state.assetClass === "forex") {
    exchangeKeyword = "forex";
    shareKeyword = "currency";
  } else if (state.assetClass === "indices") {
    exchangeKeyword = "index";
    shareKeyword = "market";
  } else if (state.assetClass === "commodities") {
    exchangeKeyword = "commodity";
    shareKeyword = "price";
  } else {
    switch (state.marketPrefix) {
      case "OSE":
        exchangeKeyword = "Oslo Børs";
        shareKeyword = "aksje";
        break;
      case "OMXSTO":
        exchangeKeyword = "Stockholmsbörsen";
        shareKeyword = "aktie";
        break;
      case "OMXC":
        exchangeKeyword = "Nasdaq Copenhagen"; shareKeyword = "aktie"; break;
      case "XETR":
        exchangeKeyword = "Xetra";
        shareKeyword = "Aktie";
        break;
      case "EPA":
        exchangeKeyword = "Euronext Paris"; shareKeyword = "action"; break;
      case "AMS":
        exchangeKeyword = "Euronext Amsterdam"; shareKeyword = "aandeel"; break;
      case "EBR":
        exchangeKeyword = "Euronext Brussels"; shareKeyword = "action"; break;
      case "ELI":
        exchangeKeyword = "Euronext Lisbon"; shareKeyword = "ação"; break;
      case "SSE":
        exchangeKeyword = "Shanghai Stock Exchange";
        shareKeyword = "股票";
        break;
      case "NASDAQ":
      case "NYSE":
      case "DJI":
      default:
        exchangeKeyword = "stock";
        shareKeyword = "stock";
        break;
    }
  }

  let searchSubject = "";
  if (dynamicFullName.toLowerCase() === rawTicker.toLowerCase()) {
    searchSubject = `"${cleanQueryTicker} ${shareKeyword}" OR "${cleanQueryTicker} ${exchangeKeyword}"`;
  } else {
    searchSubject = `"${dynamicFullName}" OR "${cleanQueryTicker} ${shareKeyword}" OR "${cleanQueryTicker} ${exchangeKeyword}"`;
  }

  let gl = "US", hl = "en-US", ceid = "US:en";

  switch(state.lang) {
    case "no": 
      gl = "NO"; hl = "no"; ceid = "NO:no"; 
      break;
    case "de": 
      gl = "DE"; hl = "de"; ceid = "DE:de"; 
      break;
    case "es": 
      gl = "ES"; hl = "es"; ceid = "ES:es"; 
      break;
    case "fr": 
      gl = "FR"; hl = "fr"; ceid = "FR:fr"; 
      break;
    case "it": 
      gl = "IT"; hl = "it"; ceid = "IT:it"; 
      break;
    case "ja": 
      gl = "JP"; hl = "ja"; ceid = "JP:ja"; 
      break;
    case "zh": 
      gl = "CN"; hl = "zh-CN"; ceid = "CN:zh-CN"; 
      break;
    case "en":
    default: 
      gl = "US"; hl = "en-US"; ceid = "US:en"; 
      break;
  }

  const query = searchSubject;
  const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;

  let parsedArticles = [];
  try {
    const res = await fetch(rssUrl);
    if (res.ok) {
      const xmlText = await res.text();
      if (xmlText) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");
        const items = xmlDoc.querySelectorAll("item");

        items.forEach((item) => {
          const title = item.querySelector("title")?.textContent || "";
          const link = item.querySelector("link")?.textContent || "#";
          const pubDateStr = item.querySelector("pubDate")?.textContent || "";
          const pubDate = pubDateStr ? new Date(pubDateStr).getTime() / 1000 : Date.now() / 1000;

          if (title && !parsedArticles.some(a => a.headline === title)) {
            parsedArticles.push({
              headline: title,
              url: link,
              datetime: pubDate,
              ticker: rawTicker
            });
          }
        });
      }
    }
  } catch (err) {}

if (parsedArticles.length === 0) {
    let yahooSym = rawTicker;
    const indMap = { SPX: "^GSPC", IXIC: "^IXIC", NDX: "^NDX", NAS100: "^NDX", NASDAQ: "^IXIC", DJI: "^DJI", GDAXI: "^GDAXI", FTSE: "^FTSE", N225: "^N225", HSI: "^HSI", OBX: "OBX.OL", OSEBX: "^OSEBX" };
    
    if (indMap[rawTicker]) {
      yahooSym = indMap[rawTicker];
    } else if (state.assetClass === "forex") {
      yahooSym = `${rawTicker}=X`;
    } else if (state.assetClass === "crypto") {
      yahooSym = `${rawTicker.replace("-USD", "").replace("USD", "")}-USD`;
    } else if (state.assetClass === "commodities") {
      const commMap = { GOLD: "GC=F", SILVER: "SI=F", USOIL: "CL=F", UKOIL: "BZ=F", NATGAS: "NG=F", COPPER: "HG=F" };
      yahooSym = commMap[rawTicker] || rawTicker;
    } else {
      if (state.marketPrefix === "SSE") yahooSym += ".SS";
      else if (state.marketPrefix === "EPA") yahooSym += ".PA";
      else if (state.marketPrefix === "AMS") yahooSym += ".AS";
      else if (state.marketPrefix === "EBR") yahooSym += ".BR";
      else if (state.marketPrefix === "ELI") yahooSym += ".LS";
      else if (state.marketPrefix === "OSE") yahooSym += ".OL";
      else if (state.marketPrefix === "XETR") yahooSym += ".DE";
      else if (state.marketPrefix === "OMXSTO") yahooSym += ".ST";
      else if (state.marketPrefix === "OMXC") yahooSym += ".CO";
    }
    
    parsedArticles = await fetchYahooNews(yahooSym, rawTicker);
    // Web: Yahoo has no news by symbol for most non-US tickers, but does by company name
    if (parsedArticles.length === 0 && dynamicFullName && dynamicFullName.toLowerCase() !== rawTicker.toLowerCase()) {
      parsedArticles = await fetchYahooNewsByName(dynamicFullName, rawTicker);
    }
  }

  return parsedArticles.sort((a, b) => b.datetime - a.datetime).slice(0, MAX_ARTICLES_PRO);
}

async function fetchYahooNewsByName(fullName, rawTicker) {
  const plain = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ø/gi, "o").replace(/æ/gi, "ae");
  const short = fullName.replace(/\(publ\)/gi, "").replace(/[,.]/g, " ")
    .replace(/\s+(ASA|AS|AB|A\/S|Oyj|Abp|plc|PLC|Ltd|Limited|Inc|Corp|Corporation|SA|S\.A|NV|N\.V|AG|SE|SpA|Holding|Holdings|Group|Co)\b/g, " ").replace(/\s+/g, " ").trim();
  const tries = [...new Set([fullName, plain(fullName), short, plain(short)])];
  const key = plain(short.split(" ")[0]).toLowerCase();
  for (const q of tries) {
    const found = await fetchYahooNews(q, rawTicker);
    if (!found.length) continue;
    const match = found.filter(a => plain(a.headline).toLowerCase().includes(key) || a.headline.includes(rawTicker));
    return match.length ? match : found;
  }
  return [];
}

async function fetchYahooNews(yahooSym, rawTicker) {
  const searchUrl = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(yahooSym)}&newsCount=15`;
  let articles = [];
  try {
    const res = await fetch(searchUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.news) {
        data.news.seekItem = data.news;
        data.news.forEach((item) => {
          const title = item.title || "";
          const link = item.link || "#";
          const pubDate = item.providerPublishTime || (Date.now() / 1000);
          if (title) {
            articles.push({
              headline: title,
              url: link,
              datetime: pubDate,
              ticker: rawTicker
            });
          }
        });
      }
    }
  } catch (err) {}
  return articles;
}

// Whole-word matcher (Unicode aware, so "cut" doesn't match "execute" and "stiger" works)
const wordListRegex = (words) => new RegExp(`(?<![\\p{L}\\p{N}])(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "iu");
const SENTIMENT_POSITIVE_RE = wordListRegex(PATTERNS.SENTIMENT_POSITIVE);
const SENTIMENT_NEGATIVE_RE = wordListRegex(PATTERNS.SENTIMENT_NEGATIVE);

// Headline score 1-10: starts neutral at 3, +2 per positive headline, -2 per negative one,
// +1 for an insider/earnings/contract headline with no clear tone
function evaluateScore(articles) {
  if (!articles || articles.length === 0) return 1;
  let score = 3;
  for (const art of articles) {
    const text = (art.headline || "").toLowerCase();
    const isPositive = SENTIMENT_POSITIVE_RE.test(text);
    const isNegative = SENTIMENT_NEGATIVE_RE.test(text);
    if (isPositive && !isNegative) {
      score += 2;
    } else if (isNegative && !isPositive) {
      score -= 2;
    } else if ([...PATTERNS.INSIDER, ...PATTERNS.EARNINGS, ...PATTERNS.CONTRACTS].some(kw => text.includes(kw))) {
      score += 1;
    }
  }
  return Math.min(10, Math.max(1, score));
}

function renderNewsList(articles) {
  const feed = document.getElementById("news-feed");
  if (!feed) return;
  const t = TICKERPULSE_I18N[state.lang] || TICKERPULSE_I18N.en;
  feed.innerHTML = "";

  if (!articles || articles.length === 0) {
    const li = document.createElement("li");
    li.className = "status-msg";
    li.textContent = t.noNews;
    feed.appendChild(li);
    return;
  }

  articles.sort((a, b) => b.datetime - a.datetime);

  let pinnedEarningsArticle = null;
  const earningsKeywords = ["q1", "q2", "q3", "q4", "quarterly", "results", "resultater", "rapport", "revenue", "resultat", "omsetning", "kvartal"];
  
  const earningsIndex = articles.findIndex(item => {
    const lower = item.headline.toLowerCase();
    return earningsKeywords.some(kw => lower.includes(kw)) && 
           (lower.includes("revenue") || lower.includes("result") || lower.includes("rapport") || lower.includes("q") || lower.includes("omsetning") || lower.includes("kvartal"));
  });

  if (earningsIndex !== -1) {
    pinnedEarningsArticle = articles.splice(earningsIndex, 1)[0];
  }

  let displayPool = [...articles];
  if (pinnedEarningsArticle) {
    displayPool.unshift(pinnedEarningsArticle);
  }

  const limit = state.isPro ? MAX_ARTICLES_PRO : MAX_ARTICLES_FREE;
  const displayArticles = displayPool.slice(0, limit);

  displayArticles.forEach((item) => {
    const li = document.createElement("li");
    const highlightTag = detectHighlight(item.headline);

    const isPinnedEarnings = (item === pinnedEarningsArticle);
    if (isPinnedEarnings || highlightTag) {
      li.classList.add("highlight");
    }

    const dateObj = item.datetime ? new Date(item.datetime * 1000) : new Date();
    const dateStr = dateObj.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
    const timeStr = dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const datetimeFormatted = `${dateStr}, ${timeStr}`;

    const iconDiv = document.createElement("div");
    iconDiv.className = "news-meta";

    const tickerBadge = document.createElement("span");
    tickerBadge.className = "ticker-badge";
    tickerBadge.textContent = item.ticker;
    iconDiv.appendChild(tickerBadge);

    if (isPinnedEarnings) {
      const pinBadge = document.createElement("span");
      pinBadge.className = "highlight-tag";
      pinBadge.style.cssText = "background:#22c55e; color:#fff;";
      pinBadge.textContent = "📌 EARNINGS PIN";
      iconDiv.appendChild(pinBadge);
    }
    
    if (!isPinnedEarnings && highlightTag) {
      const hlBadge = document.createElement("span");
      hlBadge.className = "highlight-tag";
      hlBadge.textContent = highlightTag;
      iconDiv.appendChild(hlBadge);
    }

    const timeSpan = document.createElement("span");
    timeSpan.className = "news-time";
    timeSpan.textContent = datetimeFormatted;
    iconDiv.appendChild(timeSpan);

    const titleLink = document.createElement("a");
    titleLink.href = item.url;
    titleLink.target = "_blank";
    titleLink.className = "news-title";
    titleLink.textContent = item.headline;

    li.appendChild(iconDiv);
    li.appendChild(titleLink);
    feed.appendChild(li);
  });

  if (!state.isPro && displayPool.length > MAX_ARTICLES_FREE) {
    const upgradeLi = document.createElement("li");
    upgradeLi.className = "status-msg";
    upgradeLi.style.cursor = "pointer";
    upgradeLi.style.color = "#e53935";
    upgradeLi.style.fontWeight = "bold";
    upgradeLi.textContent = state.lang === "no" ? "🔒 Oppgrader til PRO for å se alle nyheter" : "🔒 Upgrade to PRO to view all news";
    upgradeLi.addEventListener("click", () => {
      if (extpay) extpay.openPaymentPage();
    });
    feed.appendChild(upgradeLi);
  }
}

function detectHighlight(text) {
  const lower = text.toLowerCase();
  if (PATTERNS.EARNINGS.some(kw => lower.includes(kw))) return "EARNINGS";
  if (PATTERNS.INSIDER.some(kw => lower.includes(kw))) return "INSIDER";
  if (PATTERNS.CONTRACTS.some(kw => lower.includes(kw))) return "CONTRACT";
  return null;
}

function saveState() {
  chrome.storage.local.set({ state });
}
