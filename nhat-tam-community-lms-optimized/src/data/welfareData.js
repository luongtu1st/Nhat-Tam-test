// =============================================================================
// DỮ LIỆU KIẾN THỨC & ĐỀ THI:
// 1. 社会福祉士 (Chuyên viên Công tác Xã hội - Luyện thi Quốc gia 新カリキュラム)
// 2. 介護福祉士 (Nhân viên Chăm sóc Phúc lợi - Ôn tập kiến thức cốt lõi)
// =============================================================================

export const SHAKAI_KNOWLEDGE = [
  {
    "id": "sw_k01_1",
    "subject": "科目 01: 医学概論",
    "titleJa": "心身の成長・老化とICF・予防の3段階",
    "titleVi": "Phát triển, lão hóa, mô hình ICF & 3 cấp độ dự phòng (Giáo trình 2027)",
    "summaryJa": "スキャモンの発育曲線は神経型が出生直後に急発育、リンパ型が10〜12歳で20歳時の2倍。高齢者は収縮期血圧・脈圧・残気量が上昇し、肺活量・一秒率・流動性知能・深いノンレム睡眠は低下する。ICF（2001年WHO採択）は「活動（個人的行為）」と「参加（社会との接点）」を区別し、予防は一次（生活習慣改善・予防接種）・二次（健診・早期発見）・三次（リハビリテーション）の3段階。",
    "summaryVi": "Đường cong Scammon: nhóm Thần kinh tăng mạnh ngay sau sinh, Bạch huyết đạt gấp đôi mức 20 tuổi lúc 10–12 tuổi. Người cao tuổi tăng huyết áp tâm thu, hiệu áp và thể tích cặn; giảm dung tích sống, trí tuệ linh hoạt và ngủ sâu NREM. ICF (WHO 2001) phân biệt Hoạt động (cá nhân) và Tham gia (xã hội). 3 cấp dự phòng: Cấp 1 (tiêm chủng/lối sống), Cấp 2 (khám sàng lọc/điều trị sớm), Cấp 3 (phục hồi chức năng).",
    "examTip": "Hay bẫy: 残気量 và 脈圧 là các chỉ số TĂNG theo tuổi (không giảm); ICF áp dụng cho TẤT CẢ mọi người (không chỉ người khuyết tật)."
  },
  {
    "id": "sw_k01_2",
    "subject": "科目 01: 医学概論",
    "titleJa": "循環器・脳血管・認知症・指定難病の要点",
    "titleVi": "Tuần hoàn, mạch máu não, sa sút trí tuệ & bệnh nan y chỉ định",
    "summaryJa": "高血圧基準は140/90mmHg以上。肺動脈には静脈血、肺静脈には動脈血が流れる。AEDが有効な不整脈は心室細動。脳塞栓は活動時に急激発症、くも膜下出血は脳動脈瘤破裂が原因。2024年死因1位は悪性新生物（男性1位：肺、女性1位：大腸）。指定難病は患者数人口0.1%程度（2026年4月時点348疾病）。アルツハイマー型は女性に多く病識なし、脳血管性は男性に多くまだら認知症・感情失禁・病識あり。",
    "summaryVi": "Tăng huyết áp ≥140/90 mmHg; động mạch phổi chứa máu tĩnh mạch, tĩnh mạch phổi chứa máu động mạch; AED hiệu quả với rung thất. Tử vong ung thư 2024: nam số 1 là phổi, nữ số 1 là đại tràng. Bệnh nan y chỉ định: ~0,1% dân số (348 bệnh, 4/2026). Alzheimer hay gặp ở nữ và không có ý thức bệnh; mạch máu hay gặp ở nam, sa sút từng mảng và mất kiểm soát cảm xúc.",
    "examTip": "Phân biệt kỹ: エリスロポエチン (tăng hồng cầu), インスリン (GIẢM đường huyết), ウェルニッケ中枢 (mất ngôn ngữ cảm giác) vs ブローカ中枢 (mất ngôn ngữ vận động)."
  },
  {
    "id": "sw_k02_1",
    "subject": "科目 02: 心理学と心理的支援",
    "titleJa": "神経系・欲求階層・学習・記憶・防衛機制",
    "titleVi": "Hệ thần kinh, tháp nhu cầu Maslow, học tập, trí nhớ & cơ chế phòng vệ",
    "summaryJa": "脳幹は中脳・橋・延髄。マズローの欲求は下位（生理→安全→社会→承認＝欠乏欲求）が充足すると上位（自己実現＝成長欲求）が生じる。パブロフはレスポンデント条件づけ、スキナーはオペラント条件づけ。長期記憶のうち自転車など「手続き記憶」は加齢の影響を受けにくい。防衛機制は合理化・退行・抑圧・投影・置き換え・昇華・反動形成などを区別する。",
    "summaryVi": "Thân não gồm não giữa, cầu não, hành não. Tháp Maslow đi từ dưới lên (4 tầng thiếu hụt → Tự hiện thực hóa). Pavlov (điều kiện hóa cổ điển) vs Skinner (điều kiện hóa thao tác). Trí nhớ thủ tục (đạp xe) ít chịu ảnh hưởng bởi lão hóa. Phân biệt rõ các cơ chế phòng vệ: hợp lý hóa, thoái lui, dồn nén, phóng chiếu, chuyển di, thăng hoa, phản ứng ngược.",
    "examTip": "Hay bẫy: ワーキングメモリー (trí nhớ làm việc) bị ảnh hưởng rõ bởi lão hóa; 結晶性知能 (kết tinh) được duy trì còn 流動性知能 (linh hoạt) giảm theo tuổi."
  },
  {
    "id": "sw_k02_2",
    "subject": "科目 02: 心理学と心理的支援",
    "titleJa": "発達段階・心理検査・主要心理療法",
    "titleVi": "Các giai đoạn phát triển, trắc nghiệm tâm lý & liệu pháp tâm lý chính",
    "summaryJa": "ピアジェは感覚運動期→前操作期→具体的操作期→形式的操作期。エリクソンは青年期「同一性 対 同一性混乱」、成年中期「生殖性 対 停滞」。人格検査の投影法はロールシャッハ・バウム・TAT・P-Fスタディ、質問紙法はYG・MMPI・CMI・東大式エゴグラム、作業検査法は内田クレペリン。ロジャーズの3態度は自己一致・共感的理解・無条件の肯定的関心、森田療法は「あるがまま」、ブリーフセラピーは現在・未来志向。",
    "summaryVi": "Piaget: Cảm giác-vận động → Tiền thao tác → Thao tác cụ thể → Thao tác hình thức. Erikson: Thanh niên (Bản sắc vs Nhầm lẫn), Trung niên (Tạo sinh vs Trì trệ). Trắc nghiệm phóng chiếu (Rorschach, Baum, TAT, P-F) vs bảng câu hỏi (YG, MMPI, CMI, TEG) vs bài tập (Uchida-Kraepelin). Rogers gồm 3 thái độ cốt lõi; Morita chấp nhận 'như vốn có'; Brief Therapy hướng hiện tại/tương lai.",
    "examTip": "Phân biệt: 自由連想法 thuộc 精神分析療法 (Freud), không phải 認知行動療法; 自律訓練法 (Schultz) khác 臨床動作法."
  },
  {
    "id": "sw_k03_1",
    "subject": "科目 03: 社会学と社会システム",
    "titleJa": "社会学の主要理論家と日本の人口統計（2024–2026）",
    "titleVi": "Các nhà xã hội học kinh điển & thống kê dân số Nhật Bản mới nhất",
    "summaryJa": "パーソンズはAGIL図式（経済・政治・法律・文化）とダブル・コンティンジェンシー。デュルケームは機械的連帯→有機的連帯・社会実在論・自殺論4類型。ヴェーバーは社会名目論・理解社会学・支配の3類型・官僚制。日本の高齢化率は29.3%（過去最高）、合計特殊出生率は1.15（2024年、15〜49歳女性対象）、当初所得ジニ係数0.5855→再分配後0.3825、全世帯平均所得536万円（国民生活基礎調査）。",
    "summaryVi": "Parsons (AGIL, tính phụ thuộc kép), Durkheim (đoàn kết cơ học → hữu cơ, thuyết hiện thực xã hội, 4 loại tự sát), Weber (duy danh, xã hội học thấu hiểu, 3 loại thống trị, bộ máy quan liêu). Nhật Bản: tỷ lệ già hóa 29,3% (kỷ lục), tổng tỷ suất sinh 1,15 (2024, nữ 15–49 tuổi), Gini 0,5855 → 0,3825 sau tái phân phối, thu nhập bình quân hộ 5,36 triệu yên.",
    "examTip": "Chú ý công thức: 老年人口指数 và 従属人口指数 đều chia cho 生産年齢人口 (15–64 tuổi), KHÔNG chia cho tổng dân số."
  },
  {
    "id": "sw_k03_2",
    "subject": "科目 03: 社会学と社会システム",
    "titleJa": "社会集団・役割概念・社会的ジレンマ・逸脱理論",
    "titleVi": "Nhóm xã hội, vai trò xã hội, nghịch lý xã hội & lý thuyết lệch chuẩn",
    "summaryJa": "テンニース（ゲマインシャフト→ゲゼルシャフト）、マッキーヴァー（家族はアソシエーション）、クーリー（一次・二次集団）、サムナー（内集団・外集団）。ゴッフマンは役割距離、パットナムはソーシャルキャピタル（信頼・互酬性・水平関係）。オルソンはフリーライダー・選択的誘因、ハーディンは共有地の悲劇。サザーランドは分化的接触理論、ベッカーはラベリング論、ハーシは社会的絆理論（愛着・投資・巻き込み・信念）。",
    "summaryVi": "Tönnies (Gemeinschaft → Gesellschaft), MacIver (gia đình là Association), Cooley (nhóm sơ cấp/thứ cấp), Sumner (nhóm trong/ngoài). Goffman (khoảng cách vai trò), Putnam (vốn xã hội). Olson (Free Rider, khích lệ chọn lọc), Hardin (Bi kịch tài sản chung). Sutherland (tiếp xúc phân hóa), Becker (gán nhãn), Hirschi (4 sợi dây liên kết xã hội).",
    "examTip": "Hay bẫy: ソーシャルキャピタル là mạng lưới lòng tin cộng đồng (KHÔNG phải hạ tầng đường sá 社会資本); SDGs đo nghèo cực đoan bằng 国際貧困線 (2,15 USD/ngày)."
  },
  {
    "id": "sw_k04_1",
    "subject": "科目 04: 社会福祉の原理と政策",
    "titleJa": "社会福祉法の歩み・福祉レジーム・ニード分類",
    "titleVi": "Luật Phúc lợi xã hội, mô hình nhà nước phúc lợi & phân loại nhu cầu",
    "summaryJa": "1950年勧告が社会保障の4部門を定義。2000年社会福祉法改正で措置から契約へ転換し、2020年改正で市町村の「重層的支援体制整備事業」が創設された。エスピン＝アンデルセンは自由主義・保守主義・社会民主主義の3レジーム、ティトマスは残余的・産業的業績達成・制度的再分配の3モデルを分類。ブラッドショーのニード4分類は規範的・感得・表明・比較。三浦文夫は貨幣的ニードと非貨幣的ニードに区分。",
    "summaryVi": "Khuyến nghị 1950 định nghĩa 4 trụ cột an sinh; sửa đổi Luật Phúc lợi XH năm 2000 chuyển từ chỉ định (措置) sang hợp đồng (契約), năm 2020 lập Sự nghiệp hỗ trợ đa tầng (重層的支援体制整備事業). Esping-Andersen (3 mô hình), Titmuss (3 mô hình), Bradshaw (4 loại nhu cầu: chuẩn mực, tự cảm nhận, bày tỏ, so sánh), Miura Fumio (nhu cầu tiền tệ vs phi tiền tệ).",
    "examTip": "Hay bẫy: 普遍主義 không kiểm tra tài sản, ít kỳ thị (スティグマ); 選別主義 kiểm tra tài sản (ミーンズテスト) và dễ gây kỳ thị."
  },
  {
    "id": "sw_k04_2",
    "subject": "科目 04: 社会福祉の原理と政策",
    "titleJa": "福祉供給（準市場・NPM）・地域包括ケア・就労政策",
    "titleVi": "Cung ứng phúc lợi (bán thị trường, NPM), chăm sóc cộng đồng & chính sách việc làm",
    "summaryJa": "ウルフェンデンは福祉多元主義、ルグランは営利事業者も参入する準市場（介護保険等）を提唱。割当（ラショニング）は市場を通さない資源配分。地域包括ケアシステムは住まい・医療・介護・予防・生活支援を日常生活圏域（おおむね30分以内）で一体提供し、高齢者だけでなく障害者や子どもも対象。関連用語：ワークフェア（就労義務と給付）、ベーシックインカム（無条件・個人単位の現金支給）、アクティベーション。",
    "summaryVi": "Wolfenden (đa nguyên phúc lợi), Le Grand (bán thị trường cho phép cả doanh nghiệp tham gia như Bảo hiểm điều dưỡng). Phân bổ định mức (Rationing) không đi qua thị trường. Hệ thống chăm sóc cộng đồng toàn diện tích hợp nhà ở-y tế-điều dưỡng-phòng ngừa-hỗ trợ sinh hoạt trong phạm vi ~30 phút, hướng tới cả người cao tuổi, khuyết tật và trẻ em.",
    "examTip": "Trong 4 hình thức hỗ trợ (自助・互助・共助・公助), các chế độ bảo hiểm xã hội (y tế, điều dưỡng) thuộc 共助, KHÔNG phải 公助."
  },
  {
    "id": "sw_k05_1",
    "subject": "科目 05: 社会保障",
    "titleJa": "社会保障給付費（135.5兆円）と公的年金制度（2026年最新）",
    "titleVi": "Chi trả an sinh xã hội & Hệ thống Lương hưu công lập (cập nhật 2026)",
    "summaryJa": "2023年度社会保障給付費は135.5兆円（部門別1位：年金41.6%→医療33.6%→福祉その他24.7%）。国民負担率は45.7%（2026年度見通し）。公的年金は賦課方式の2階建て：第1号（20〜60歳未満、定額17,920円/月）、第2号（厚生年金18.3%労使折半）、第3号（被扶養配偶者）。老齢基礎年金の受給資格期間は10年以上、国庫負担1/2、繰上げ60歳〜・繰下げ〜75歳。2026年4月より離婚時年金分割の請求期限が2年から5年へ延長。",
    "summaryVi": "Chi trả an sinh 2023: 135,5 nghìn tỷ yên (Lương hưu 41,6% > Y tế 33,6% > Phúc lợi khác 24,7%). Tỷ lệ gánh nặng quốc dân 45,7% (dự kiến 2026). Lương hưu công 2 tầng vận hành theo phân bổ (賦課方式): Loại 1 đóng 17.920 yên/tháng, Loại 2 đóng 18,3% chia đôi chủ-thợ, thời gian đủ điều kiện 10 năm, ngân sách gánh 1/2. Từ 4/2026, hạn yêu cầu chia lương hưu khi ly hôn tăng lên 5 năm.",
    "examTip": "Phân biệt: 障害基礎年金 chỉ có bậc 1–2; bậc 3 và 障害手当金 chỉ có ở 障害厚生年金. 遺族基礎年金 yêu cầu phải có con (từ 2014 mở cho cả hộ đơn thân cha)."
  },
  {
    "id": "sw_k05_2",
    "subject": "科目 05: 社会保障",
    "titleJa": "労働保険（労災・雇用）・児童手当改正・諸外国比較",
    "titleVi": "Bảo hiểm lao động, sửa đổi Trợ cấp trẻ em & so sánh quốc tế",
    "summaryJa": "労災保険は全額事業主負担・労働基準監督署が窓口・自己負担なし（パート・昼間学生・外国人も適用）。雇用保険は週20時間以上・31日以上見込み（昼間学生は原則除外）・ハローワークが窓口・年齢上限なし。介護休業給付は通算93日（最大3回、67%）。2024年10月改正後の児童手当は高校修了まで延長・所得制限撤廃・第3子以降月3万円。諸外国：イギリスNHS（税・原則無料）、スウェーデン（コミューン福祉・レギオン医療）、ドイツ（5種の社会保険）、アメリカ（メディケア高齢者・メディケイド低所得者）。",
    "summaryVi": "Bảo hiểm Tai nạn lao động: chủ đóng 100%, miễn phí khám chữa, áp dụng cả sinh viên làm thêm/người nước ngoài (cơ quan: Thanh tra lao động). Bảo hiểm Thất nghiệp: ≥20h/tuần, không giới hạn tuổi trên, trừ sinh viên chính quy (cơ quan: Hello Work). Trợ cấp trẻ em từ 10/2024 mở tới hết THPT, bỏ giới hạn thu nhập, con thứ 3 nhận 30.000 yên/tháng.",
    "examTip": "Hay bẫy: 昼間学生 được hưởng 労災保険 nhưng KHÔNG thuộc 雇用保険; 育児休業給付金 tối đa đến 2 tuổi (không phải 3 tuổi)."
  }
];

export const SHAKAI_QUESTIONS = [
  {
    id: 'sw_q1',
    track: 'shakai_fukushishi',
    subject: '権利擁護を支える法制度',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '日常生活自立支援事業に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '実施主体は、市町村（特別区を含む）である。',
      '判断能力が完全に喪失し、本人の利用意思が確認できない場合でも契約できる。',
      '援助の内容には、福祉サービスの利用援助や日常的金銭管理サービスが含まれる。',
      '利用者の不動産の売却処分を代理して行うことができる。',
      '利用料は法律により一律無料と定められている。'
    ],
    correctIndices: [2],
    explanationJa: '日常生活自立支援事業の実施主体は「都道府県・指定都市社会福祉協議会」であり、契約締結には本人の判断能力（契約内容を理解できる程度）が必要。不動産売却などの重要な財産処分は対象外。',
    explanationVi: 'Đáp án đúng là (3). Cơ quan thực hiện là Hội đồng Phúc lợi Xã hội cấp tỉnh/thành phố chỉ định (không phải 市町村). Chương trình hỗ trợ sử dụng dịch vụ phúc lợi và quản lý tiền sinh hoạt hằng ngày, KHÔNG có quyền đại diện bán bất động sản và có thu phí (trừ hộ bảo trợ xã hội được miễn).'
  },
  {
    id: 'sw_q2',
    track: 'shakai_fukushishi',
    subject: '刑事司法と福祉',
    type: 'case_study',
    selectCount: 2,
    questionJa: '【事例問題】知的障害のあるAさん（35歳）は窃盗罪で服役中であり、身寄りがない。満期出所後の生活基盤を整えるため、地域生活定着支援センターの相談員が行う支援として、適切なものを2つ選びなさい。',
    optionsJa: [
      '保護観察所と協働し、出所前から帰住先や福祉サービスの調整（特別調整）を行う。',
      '本人の同意を得ずに、矯正施設内での懲罰内容を変更する。',
      '出所後に障害福祉サービスを利用できるよう、市町村の窓口や相談支援事業所と連携する。',
      'Aさんに代わって検察官の起訴処分を取り消す手続きを行う。',
      '出所後の支援は刑務所職員の専権事項であるため、地域の福祉機関には一切連絡しない。'
    ],
    correctIndices: [0, 2],
    explanationJa: '地域生活定着支援センターは、保護観察所や矯正施設、地域の福祉機関（市町村・相談支援事業所等）と連携し、退所前から住居確保や障害福祉サービス利用に向けた調整を行う。',
    explanationVi: 'Đáp án đúng là (1) và (3). Trung tâm 地域生活定着支援センター phối hợp với 保護観察所 thực hiện 特別調整 ngay từ trước khi mãn hạn và kết nối chính quyền địa phương/cơ sở hỗ trợ người khuyết tật. Trung tâm không có quyền can thiệp tư pháp hay kỷ luật trại giam.'
  },
  {
    id: 'sw_q3',
    track: 'shakai_fukushishi',
    subject: 'ソーシャルワークの基盤と専門職',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '国際生活機能分類（ICF）の構成要素に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '「活動」とは、生命維持や生活機能に関わる心身の器官・組織の生理的機能を指す。',
      '「環境因子」には、個人の年齢、性別、生活歴、価値観が含まれる。',
      '障害を「機能障害→能力低下→社会的不利」という一方向の因果関係のみで捉えている。',
      '「参加」とは、生活・人生場面への関わり（就労、地域活動、趣味など）を指す。',
      'ICFは障害者のみを対象としており、健常者には適用されない。'
    ],
    correctIndices: [3],
    explanationJa: 'ICFでは「心身機能・身体構造」「活動」「参加」と、背景因子である「環境因子」「個人因子」が双方向に影響し合うモデルを採用し、すべての人を対象としている。',
    explanationVi: 'Đáp án đúng là (4). "参加" (Participation) là sự tham gia vào các bối cảnh đời sống (làm việc, sinh hoạt cộng đồng). Câu (2) mô tả 個人因子 chứ không phải 環境因子; câu (3) là mô hình cũ ICIDH; câu (5) sai vì ICF áp dụng cho TẤT CẢ mọi người.'
  },
  {
    id: 'sw_q4',
    track: 'shakai_fukushishi',
    subject: '児童・家庭福祉 / SSW',
    type: 'case_study',
    selectCount: 2,
    questionJa: '【事例問題】中学校に通うBさん（14歳）は不登校が続いており、家庭では親の失業による経済的困窮と孤立が見られる。スクールソーシャルワーカー（SSW）の対応として、適切なものを2つ選びなさい。',
    optionsJa: [
      'Bさん個人の心理的問題だけに限定し、家庭の経済状況には一切触れない。',
      '家庭訪問等を通じて保護者の思いを受け止め、生活困窮者自立支援制度などの社会資源につなぐ。',
      '担任教師やスクールカウンセラーと連携し、学校内の支援体制（チーム学校）を調整する。',
      '保護者の承諾なしに、Bさんの家庭事情をクラスの全生徒に公表して協力を求める。',
      '教育委員会の許可なく、直ちにBさんの親権を剥奪する審判を言い渡す。'
    ],
    correctIndices: [1, 2],
    explanationJa: 'SSWは「人と環境の交互作用」の視点から、家庭・学校・地域の福祉資源（生活困窮者自立支援制度等）を結びつけ、校内チームと協働して環境へ働きかける。',
    explanationVi: 'Đáp án đúng là (2) và (3). SSW tiếp cận theo hệ sinh thái: lắng nghe gia đình, kết nối chế độ hỗ trợ người khó khăn tài chính (生活困窮者自立支援制度) và phối hợp cùng giáo viên/SC trong mô hình "Team Gakkou".'
  },
  {
    id: 'sw_q5',
    track: 'shakai_fukushishi',
    subject: '社会保障・高齢者福祉',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '介護保険制度における第2号被保険者に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '年齢要件は、40歳以上65歳未満の医療保険加入者である。',
      '交通事故による後遺症で要介護状態になった場合でも、介護保険の給付対象となる。',
      '第2号被保険者の保険料は、原則として年金からの特別徴収により徴収される。',
      '要介護認定の申請は、都道府県知事に対して行う。',
      '保険給付の自己負担割合は、所得にかかわらず一律3割である。'
    ],
    correctIndices: [0],
    explanationJa: '第2号被保険者は40〜64歳の医療保険加入者で、16の特定疾病が原因の場合のみ給付対象（交通事故は対象外）。保険料は医療保険料と一括して徴収され、認定申請先は市町村である。',
    explanationVi: 'Đáp án đúng là (1). Nhóm 2 là người 40–64 tuổi tham gia BHYT. Tai nạn giao thông không nằm trong 16 bệnh đặc định nên không được hưởng; đơn xin xét duyệt nộp cho 市町村, không phải Thống đốc tỉnh.'
  }
];

export const KAIGO_KNOWLEDGE = [
  {
    "id": "kg_k1",
    "subject": "生活支援技術",
    "titleJa": "脱健着患と移乗の基本",
    "titleVi": "Nguyên tắc cởi bên lành - mặc bên liệt & Hỗ trợ di chuyển",
    "summaryJa": "片麻痺のある利用者の更衣介護は「脱ぐときは健側から、着るときは患側から（脱健着患）」。移乗時は利用者の健側に車いすを斜め20〜30度に配置し、介護職は患側を支えて安全を確保する。",
    "summaryVi": "Khi thay đồ cho người liệt nửa người: Cởi tay/chân bên LÀNH trước, mặc tay/chân bên LIỆT trước. Khi chuyển sang xe lăn: đặt xe lăn nghiêng 20–30 độ về phía bên LÀNH để người bệnh làm trụ, nhân viên đỡ phía bên LIỆT.",
    "reviewCheck": "Mẹo ghi nhớ cầu thang: Lên bằng chân lành — Xuống bằng chân liệt (上りは健側から、下りは患側から)."
  },
  {
    "id": "kg_k2",
    "subject": "こころとからだのしくみ",
    "titleJa": "ボディメカニクスの原則と褥瘡予防",
    "titleVi": "Nguyên tắc Cơ học cơ thể & Phòng ngừa loét tỳ đè",
    "summaryJa": "ボディメカニクスでは支持基底面を広くし、重心を低く、利用者に近づき、てこの原理・水平移動を活用して腰痛を予防する。褥瘡予防には定期的な体位変換、除圧・体圧分散、栄養管理・皮膚の清潔保湿が基本となる。",
    "summaryVi": "Mở rộng diện tích chân đế, hạ thấp trọng tâm, tiến sát người bệnh và tận dụng đòn bẩy/di chuyển ngang để phòng đau lưng. Phòng loét tỳ đè bằng xoay trở định kỳ, giảm áp lực, dinh dưỡng đầy đủ và giữ da sạch ẩm.",
    "reviewCheck": "Vị trí dễ loét: nằm ngửa (xương cùng 仙骨部, gót chân 踵骨部); nằm nghiêng (mấu chuyển lớn 大転子部)."
  },
  {
    "id": "kg_k3",
    "subject": "認知症の理解",
    "titleJa": "4大認知症の特徴と中核症状・BPSD",
    "titleVi": "Đặc điểm 4 dạng sa sút trí tuệ chính & Triệu chứng cốt lõi / BPSD",
    "summaryJa": "アルツハイマー型は記憶障害・見当識障害が緩やかに進行。血管性認知症は脳卒中後にまだら認知症・感情失禁がみられる。レビー小体型は生々しい幻視とパーキンソン症状、前頭側頭型は人格変化・常同行動が特徴。",
    "summaryVi": "Alzheimer suy giảm trí nhớ/định hướng từ từ; Mạch máu xuất hiện sa sút từng mảng và mất kiểm soát cảm xúc; Thể Lewy nổi bật ảo thị sống động và triệu chứng Parkinson; Thùy trán-thái dương thay đổi nhân cách và hành vi lặp lại.",
    "reviewCheck": "Triệu chứng cốt lõi (中核症状) do tổn thương tế bào não; BPSD chịu ảnh hưởng mạnh của môi trường và cách giao tiếp."
  },
  {
    "id": "kg_k4",
    "subject": "医療的ケア",
    "titleJa": "喀痰吸引と経管栄養の安全管理",
    "titleVi": "Quản lý an toàn hút đờm & nuôi ăn qua ống thông",
    "summaryJa": "介護福祉士等が実施できる喀痰吸引は口腔内・鼻腔内・気管カニューレ内部、経管栄養は胃ろう・腸ろう・経鼻経管栄養（医師の指示と看護師との連携が必須）。吸引時間は1回10〜15秒以内を目安とし、経管栄養時は半座位（ファウラー位）を保つ。",
    "summaryVi": "Nhân viên điều dưỡng đủ điều kiện được hút đờm miệng/mũi/ống mở khí quản và nuôi ăn qua mở thông dạ dày/ruột/ống mũi-dạ dày (bắt buộc có chỉ định bác sĩ và phối hợp điều dưỡng). Hút mỗi lần không quá 10–15 giây; giữ tư thế nửa ngồi khi cho ăn.",
    "reviewCheck": "Tuyệt đối không tự ý rút hoặc đặt lại ống thông dạ dày khi bị tuột — phải dừng và báo ngay cho điều dưỡng/bác sĩ."
  },
  {
    "id": "kg_k5",
    "subject": "介護過程",
    "titleJa": "介護過程の4ステップ（PDCAサイクル）",
    "titleVi": "4 bước Quy trình Điều dưỡng (Chu trình PDCA)",
    "summaryJa": "介護過程は①アセスメント（情報収集・課題分析）→②計画立案（長期目標・短期目標・具体的内容）→③実施→④評価（再評価・見直し）の循環プロセスである。",
    "summaryVi": "Quy trình điều dưỡng xoay vòng 4 bước: (1) Đánh giá nhu cầu, (2) Lập kế hoạch mục tiêu dài/ngắn hạn, (3) Thực hiện, (4) Đánh giá & điều chỉnh lại.",
    "reviewCheck": "Luôn lấy mong muốn và khả năng còn lại của người sử dụng làm trung tâm (自立支援)."
  }
];

export const KAIGO_QUESTIONS = [
  {
    id: 'kg_q1',
    track: 'kaigo_fukushishi',
    subject: '生活支援技術',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '右片麻痺のある利用者の更衣介護および階段昇降の介助として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '上着を脱ぐときは右腕から脱ぎ、着るときは左腕から袖を通す。',
      '上着を脱ぐときは左腕（健側）から脱ぎ、着るときは右腕（患側）から袖を通す。',
      '階段を上るときは右足（患側）から出し、下りるときは左足（健側）から出す。',
      '移乗の際は、車いすを右（患側）に直角に配置する。',
      '着替えの時間を短縮するため、利用者ができる動作もすべて介護職が代行する。'
    ],
    correctIndices: [1],
    explanationJa: '更衣の基本は「脱健着患」。右片麻痺の場合、健側は左、患側は右なので「左から脱ぎ、右から着る」が正しい。',
    explanationVi: 'Đáp án đúng là (2). Liệt phải → bên lành là TRÁI, bên liệt là PHẢI. Áp dụng 脱健着患: cởi tay trái trước, mặc tay phải trước. Cầu thang thì ngược với câu (3): lên chân lành trước, xuống chân liệt trước.'
  },
  {
    id: 'kg_q2',
    track: 'kaigo_fukushishi',
    subject: '認知症の理解',
    type: 'case_study',
    selectCount: 1,
    questionJa: '【事例】レビー小体型認知症のCさん（78歳）が夕方になり「部屋の隅に小さな子どもが座っている」と不安そうに訴えた。介護職の初期対応として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '「そんな子どもはいませんよ、気のせいです」と強く否定して現実を教える。',
      '部屋をさらに暗くして、そのまま一人で休んでもらう。',
      '「そう見えるのですね、びっくりしましたね」と気持ちを受け止め、部屋を明るくして安心できる環境を整える。',
      'Cさんの訴えを無視して別の話題に強引に切り替える。',
      '直ちに部屋から出られないよう施錠する。'
    ],
    correctIndices: [2],
    explanationJa: 'レビー小体型認知症の特徴的な症状である「幻視」は、薄暗い環境や影で誘発されやすい。本人の不安な感情を受容しつつ、照明を明るくする等の環境調整を行うことが適切。',
    explanationVi: 'Đáp án đúng là (3). Ảo giác thị giác (幻視) là đặc trưng của sa sút trí tuệ thể Lewy, thường dễ xuất hiện khi ánh sáng yếu/bóng tối. Cần đồng cảm cảm xúc lo lắng của cụ và bật đèn sáng để điều chỉnh môi trường, không phủ nhận gay gắt.'
  },
  {
    id: 'kg_q3',
    track: 'kaigo_fukushishi',
    subject: '医療的ケア',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '経管栄養（胃ろう）を実施する際の介護職の対応として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '栄養剤の注入中は、誤嚥を防ぐため仰臥位（水平に仰向け）にする。',
      '注入終了後は、胃からの逆流を防ぐため直ちに仰向けにして休んでもらう。',
      '注入中は半座位（30〜60度程度）を保ち、注入後も30分〜1時間程度姿勢を維持する。',
      '注入速度は時間がかからないよう、全開にしてできるだけ速く落とす。',
      '栄養剤は冷蔵庫から出した直後の冷たい状態で注入する。'
    ],
    correctIndices: [2],
    explanationJa: '経管栄養では逆流・誤嚥防止のため半座位（ファウラー位）を保ち、終了後も一定時間その姿勢を維持する。冷たい栄養剤や急速注入は下痢・嘔吐の原因となる。',
    explanationVi: 'Đáp án đúng là (3). Giữ tư thế Fowler 30–60 độ trong và sau khi bơm 30–60 phút để tránh trào ngược. Bơm quá nhanh hoặc dung dịch quá lạnh dễ gây tiêu chảy, nôn ói.'
  },
  {
    id: 'kg_q4',
    track: 'kaigo_fukushishi',
    subject: 'こころとからだのしくみ',
    type: 'knowledge',
    selectCount: 1,
    questionJa: 'ボディメカニクスを活用した介護技術に関する記述として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '介護職の足を閉じて支持基底面を狭くする。',
      '介護職の重心をできるだけ高い位置に保つ。',
      '利用者の体を大きく広げた状態で持ち上げる。',
      '利用者の体に近づき、支持基底面を広く、重心を低くして水平移動を活用する。',
      '腕の筋力だけを使って真上に持ち上げる。'
    ],
    correctIndices: [3],
    explanationJa: 'ボディメカニクスでは①支持基底面を広く②重心を低く③対象に近づく④利用者の体を小さくまとめる⑤大きな筋群を使う⑥水平移動（押す・引く）の活用が基本である。',
    explanationVi: 'Đáp án đúng là (4). Nguyên tắc chuẩn của Body Mechanics: đứng sát người dùng, mở rộng chân đế, hạ thấp trọng tâm, thu gọn cơ thể người dùng và ưu tiên dịch chuyển ngang thay vì nhấc bằng sức tay/lưng.'
  }
];


// =============================================================================
// 3. LUYỆN ĐỀ JLPT (N4 / N3 / N2 / N1 — Ngữ pháp, Từ vựng, Đọc hiểu)
// =============================================================================

export const JLPT_KNOWLEDGE = [
  {
    "id": "j_n5_1",
    "level": "N5",
    "subject": "JLPT N5 — Trợ từ cơ bản",
    "titleJa": "は vs が • で vs に",
    "titleVi": "Phân biệt chủ đề, chủ ngữ và nơi diễn ra hành động",
    "summaryJa": "「は」は話題を示し、「が」は新情報や対象を示す。動作の場所は「で」、存在の場所は「に」を使う。",
    "summaryVi": "「は」 nêu chủ đề; 「が」 nhấn mạnh chủ thể/tân ngữ. Dùng 「で」 cho nơi xảy ra hành động, 「に」 cho nơi tồn tại.",
    "examTip": "Với います／あります luôn đi với 「に」; còn 食べます／勉強します đi với 「で」."
  },
  {
    "id": "j_n5_2",
    "level": "N5",
    "subject": "JLPT N5 — Chia thể động từ",
    "titleJa": "〜てください • 〜てもいいです • 〜てはいけません",
    "titleVi": "Nhờ vả, xin phép và cấm đoán cơ bản",
    "summaryJa": "「〜てください」は依頼、「〜てもいいですか」は許可、「〜てはいけません」は禁止を表す。",
    "summaryVi": "Ba mẫu câu thể て xuất hiện nhiều nhất trong đề N5 để nhờ vả, xin phép và nói điều bị cấm.",
    "examTip": "Lưu ý nhóm động từ thể て (い・ち・り → って; み・び・に → んで)."
  },
  {
    "id": "j_n5_3",
    "level": "N5",
    "subject": "JLPT N5 — Mong muốn & Lý do",
    "titleJa": "〜たいです • 〜から",
    "titleVi": "Diễn đạt mong muốn cá nhân và nguyên nhân",
    "summaryJa": "「Vます＋たいです」は話し手の希望を表す。「〜から」は理由を述べる。",
    "summaryVi": "「Vたい」 diễn tả mong muốn của bản thân (ngôi thứ 1); 「〜から」 nối mệnh đề nguyên nhân – kết quả.",
    "examTip": "Trước 「たい」 có thể dùng trợ từ 「が」 hoặc 「を」."
  },
  {
    "id": "j_n4_1",
    "level": "N4",
    "subject": "JLPT N4 — Thay đổi & Thói quen",
    "titleJa": "〜ようになる vs 〜ようにする",
    "titleVi": "Trở nên có thể vs Cố gắng tạo thói quen",
    "summaryJa": "「〜ようになる」は能力や状態の自然な変化、「〜ようにする」は意識的な努力・習慣化を表す。",
    "summaryVi": "「〜ようになる」 chỉ sự thay đổi tự nhiên (đã nói được tiếng Nhật); 「〜ようにする」 chỉ nỗ lực chủ động duy trì thói quen.",
    "examTip": "Nếu trong câu có 毎日・健康のために thường chọn 「〜ようにする」."
  },
  {
    "id": "j_n4_2",
    "level": "N4",
    "subject": "JLPT N4 — Chuẩn bị & Tiếc nuối",
    "titleJa": "〜ておく vs 〜てしまう",
    "titleVi": "Làm sẵn trước vs Lỡ làm / Hoàn tất",
    "summaryJa": "「〜ておく」は事前準備、「〜てしまう」は完了または後悔・失敗の気持ちを表す。",
    "summaryVi": "「〜ておく」 dùng khi chuẩn bị trước (đặt vé trước); 「〜てしまう」 dùng khi lỡ làm hỏng/quên hoặc làm xong hết.",
    "examTip": "Trong văn nói rút gọn thành 「〜とく」 và 「〜ちゃう／じゃう」."
  },
  {
    "id": "j_n4_3",
    "level": "N4",
    "subject": "JLPT N4 — Bị động & Sai khiến",
    "titleJa": "受身形（〜られる）vs 使役形（〜させる）",
    "titleVi": "Thể bị động và thể sai khiến",
    "summaryJa": "受身は動作を受ける立場、使役は相手に動作をさせる・許可する立場を表す。",
    "summaryVi": "Bị động nhấn mạnh đối tượng chịu tác động (thường mang sắc thái bị làm phiền); Sai khiến là bảo/cho phép ai làm gì.",
    "examTip": "Chú ý trợ từ 「に」 chỉ người thực hiện hành động trong câu bị động."
  },
  {
    "id": "j_n3_1",
    "level": "N3",
    "subject": "JLPT N3 — Ngữ pháp cốt lõi",
    "titleJa": "〜おかげで vs 〜せいで",
    "titleVi": "Phân biệt “Nhờ có...” và “Tại vì...”",
    "summaryJa": "「〜おかげで」は良い結果の原因・理由を表し、感謝の気持ちが含まれる。「〜せいで」は悪い結果の原因・理由を表し、不満や後悔の気持ちが含まれる。",
    "summaryVi": "「〜おかげで」 dùng cho kết quả TÍCH CỰC kèm lòng biết ơn. 「〜せいで」 dùng cho kết quả TIÊU CỰC kèm sự đổ lỗi hoặc tiếc nuối.",
    "examTip": "Đọc kỹ sắc thái vế sau (tốt hay xấu) để chọn ngay おかげで hay せいで."
  },
  {
    "id": "j_n3_2",
    "level": "N3",
    "subject": "JLPT N3 — Tương phản & Nhượng bộ",
    "titleJa": "〜わりに vs 〜くせに",
    "titleVi": "Tuy... nhưng (so với tiêu chuẩn) vs Đã... mà còn",
    "summaryJa": "「〜わりに」は基準から予想される程度と違う結果を表す。「〜くせに」は非難・不満の気持ちを込めて使う。",
    "summaryVi": "「〜わりに」 mang tính khách quan (rẻ so với độ rộng); 「〜くせに」 mang sắc thái chê trách, không dùng với người trên.",
    "examTip": "Câu có sắc thái chê trách nhẹ thường dùng 「〜くせに」."
  },
  {
    "id": "j_n3_3",
    "level": "N3",
    "subject": "JLPT N3 — Kính ngữ & Ứng xử",
    "titleJa": "尊敬語（お〜になる）vs 謙譲語（お〜する）",
    "titleVi": "Phân biệt Tôn kính ngữ và Khiêm nhường ngữ",
    "summaryJa": "相手の動作を高めるのが尊敬語（いらっしゃる・召し上がる）、自分の動作をへりくだるのが謙譲語（参る・いただく）である。",
    "summaryVi": "Tôn kính ngữ dùng cho hành động của ĐỐI PHƯƠNG; Khiêm nhường ngữ dùng cho hành động của BẢN THÂN.",
    "examTip": "Xác định ai là chủ ngữ của hành động trước khi chọn dạng kính ngữ."
  },
  {
    "id": "j_n2_1",
    "level": "N2",
    "subject": "JLPT N2 — Ngữ pháp trang trọng",
    "titleJa": "〜に際して（にさいして）vs 〜にあたって",
    "titleVi": "Nhân dịp / Khi thực hiện một sự kiện quan trọng",
    "summaryJa": "どちらも改まった場面で使う。「〜に際して」は特別な機会・時点、「〜にあたって」はこれから新しいことを始める前の準備・決意を述べるときに好まれる。",
    "summaryVi": "Đều dùng trong văn phong trang trọng (phát biểu, thông báo). 「〜にあたって」 mang sắc thái tích cực trước bước ngoặt mới.",
    "examTip": "Hay đi với cụm từ: 開会にあたって (nhân dịp khai mạc), 帰国に際して (nhân dịp về nước)."
  },
  {
    "id": "j_n2_2",
    "level": "N2",
    "subject": "JLPT N2 — Quan hệ điều kiện",
    "titleJa": "〜にもかかわらず vs 〜ものなら",
    "titleVi": "Bất chấp / Mặc dù vs Nếu có thể",
    "summaryJa": "「〜にもかかわらず」は予想に反する結果を表す硬い逆接。「〜ものなら」は実現が難しい仮定を表す。",
    "summaryVi": "「〜にもかかわらず」 dùng trong văn viết/tin tức khi kết quả trái ngược hoàn toàn với điều kiện vế trước.",
    "examTip": "Chú ý kết nối danh từ/tính từ な đi thẳng với 「にもかかわらず」 (không có の)."
  },
  {
    "id": "j_n2_3",
    "level": "N2",
    "subject": "JLPT N2 — Đánh giá & Khả năng",
    "titleJa": "〜かねない vs 〜かねる",
    "titleVi": "Có nguy cơ xảy ra vs Khó lòng làm được",
    "summaryJa": "「Vます＋かねない」は悪い結果が起こる危険性、「Vます＋かねる」は丁寧な断り（難しい）を表す。",
    "summaryVi": "「〜かねない」 cảnh báo nguy cơ xấu (có thể gây tai nạn); 「〜かねる」 dùng để từ chối lịch sự trong công việc.",
    "examTip": "Hai mẫu rất dễ nhầm: かねない = có thể (xấu); かねる = không thể (từ chối khéo)."
  },
  {
    "id": "j_n1_1",
    "level": "N1",
    "subject": "JLPT N1 — Văn viết & Nghị luận",
    "titleJa": "〜を余儀なくされる • 〜いかんだ",
    "titleVi": "Bị buộc phải... • Tùy thuộc vào...",
    "summaryJa": "「〜を余儀なくされる」はやむを得ずそうするしかない状況。「〜いかんだ／いかんによる」は条件次第で結果が決まることを表す。",
    "summaryVi": "Hai cấu trúc tần suất cao trong báo chí, bài nghị luận và đề đọc hiểu N1.",
    "examTip": "「〜を余儀なくされる」 luôn đi với danh từ chỉ hành động (中止・変更・避難)."
  },
  {
    "id": "j_n1_2",
    "level": "N1",
    "subject": "JLPT N1 — Nhấn mạnh & Phủ định",
    "titleJa": "〜にたえない vs 〜にたえる",
    "titleVi": "Không chịu nổi / Vô cùng vs Đủ sức chịu đựng",
    "summaryJa": "「感謝にたえない」は強い感情、「聞くにたえない」は不快で耐えられない意味。「鑑賞にたえる」は十分な価値がある意味。",
    "summaryVi": "Phân biệt theo từ đi trước: đi với 感謝/遺憾 là “vô cùng”; đi với 見る/聞く là “không nỡ nhìn/nghe”.",
    "examTip": "Rất hay ra trong 問題5 文法形式 của đề thi N1."
  },
  {
    "id": "j_n1_3",
    "level": "N1",
    "subject": "JLPT N1 — Giả định & Kết quả",
    "titleJa": "〜であれ〜であれ • 〜の極み",
    "titleVi": "Dù là... hay... • Đỉnh điểm của...",
    "summaryJa": "「AであれBであれ」は条件を問わず同じ結果になること。「〜の極み」は感情や状態が極限に達していることを表す。",
    "summaryVi": "「〜であれ」 dùng trong văn phong trang trọng để nhấn mạnh không ngoại lệ; 「〜の極み」 đi với danh từ trừu tượng (光栄の極み, 痛恨の極み).",
    "examTip": "Thường xuất hiện trong bài phát biểu chính thức và xã luận N1."
  }
];

export const JLPT_QUESTIONS = [
  {
    id: 'jlpt_q1',
    track: 'jlpt',
    subject: 'JLPT N3 — Ngữ pháp',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '明日の会議で使う資料を、今のうちに（　　）おいてください。',
    optionsJa: [
      'コピーして',
      'コピーした',
      'コピーする',
      'コピーし'
    ],
    correctIndices: [0],
    explanationJa: '「Vておく」は、ある目的のためにあらかじめ準備をしておくことを表す。',
    explanationVi: 'Đáp án đúng là (1). Cấu trúc「Vておく」diễn tả việc làm sẵn điều gì đó để chuẩn bị trước cho một mục đích (ở đây là in sẵn tài liệu cho cuộc họp ngày mai).'
  },
  {
    id: 'jlpt_q2',
    track: 'jlpt',
    subject: 'JLPT N2 — Ngữ pháp',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '新しいプロジェクトを開始する（　　）、メンバー全員で目標を確認し合った。',
    optionsJa: [
      'にあたって',
      'にかけては',
      'に反して',
      'にかかわらず'
    ],
    correctIndices: [0],
    explanationJa: '「〜にあたって」は、新しいことや重要なことを始める直前の機会・準備を表す。',
    explanationVi: 'Đáp án đúng là (1).「〜にあたって」dùng khi chuẩn bị bắt đầu một dự án/sự kiện mới quan trọng. (2) 〜にかけては: về mặt... thì giỏi; (3) 〜に反して: trái với; (4) 〜にかかわらず: bất kể.'
  },
  {
    id: 'jlpt_q3',
    track: 'jlpt',
    subject: 'JLPT N3/N2 — Kính ngữ',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '（会社の受付で）お客様：「鈴木部長はいらっしゃいますか。」\n受付：「申し訳ございません。鈴木はただいま席を（　　）。」',
    optionsJa: [
      '外していらっしゃいます',
      '外しております',
      'お外しになります',
      '外されております'
    ],
    correctIndices: [1],
    explanationJa: '社外の客に対して身内（自社の部長）の動作を述べる場合は、尊敬語を使わず謙譲語・丁重語（〜ております）を用いる。',
    explanationVi: 'Đáp án đúng là (2). Khi lễ tân nói với khách bên ngoài về trưởng phòng công ty mình (người trong nhà — ウチ), tuyệt đối KHÔNG dùng Tôn kính ngữ mà phải dùng Khiêm nhường/Lịch sự ngữ「外しております」.'
  },
  {
    id: 'jlpt_q4',
    track: 'jlpt',
    subject: 'JLPT N2/N1 — Đọc hiểu ngắn',
    type: 'case_study',
    selectCount: 1,
    questionJa: '【短文読解】語学の習得において大切なのは、一度に長時間勉強することではなく、毎日たとえ10分でも言葉に触れ続けることである。継続こそが確かな力につながる。\n問：筆者が最も言いたいことは何か。',
    optionsJa: [
      '語学を身につけるには、週末にまとめて長時間勉強するのが最も効率的だ。',
      '毎日短時間でも継続して学習することが、語学力を伸ばす上で重要だ。',
      '1日10分の勉強では、確かな語学力を身につけることは不可能である。',
      '語学の習得には特別な才能が必要であり、努力だけでは難しい。'
    ],
    correctIndices: [1],
    explanationJa: '筆者は「一度に長時間」を否定し、「毎日たとえ10分でも触れ続けること」「継続こそが確かな力につながる」と主張している。',
    explanationVi: 'Đáp án đúng là (2). Tác giả khẳng định điều quan trọng không phải học dồn một lúc nhiều giờ, mà là duy trì tiếp xúc mỗi ngày dù chỉ 10 phút — sự kiên trì tạo nên năng lực thực sự.'
  }
];
