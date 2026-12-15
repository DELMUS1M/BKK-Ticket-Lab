import type { BookingStatus, Locale } from '../types';

export interface CopyDict {
  brand: string;
  navEvents: string;
  navStatus: string;
  navAdmin: string;
  switchThemeLight: string;
  switchThemeDark: string;

  heroActionPrimary: string;
  heroActionSecondary: string;
  heroCardNameAssurance: string;
  heroBothBuyers: string;
  heroLimitedSlots: string;
  heroCountdownLabel: string;
  heroLiveNow: string;
  countdownDays: string;
  countdownHours: string;
  countdownMinutes: string;
  countdownSeconds: string;
  heroPrevShow: string;
  heroNextShow: string;

  statusOpen: string;
  statusSoon: string;
  statusClosed: string;

  slotsLeftLabel: (left: number, limit: number) => string;
  roundFull: string;
  roundClosed: string;
  roundPresale: string;
  roundGeneral: string;

  upcomingHeading: string;
  selectShow: string;
  selectedShow: string;

  stepsHeading: string;
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  step3Title: string;
  step3Body: string;

  bookingHeading: string;
  estimatorTitle: string;
  fieldConcert: string;
  fieldRound: string;
  fieldZone: string;
  fieldQty: string;
  fieldRegion: string;
  regionThailand: string;
  regionAbroad: string;
  fieldPayment: string;
  paymentCardPress: string;
  paymentBankAfter: string;
  fieldCustomerName: string;
  placeholderCustomerName: string;
  fieldContactChannel: string;
  fieldContactHandle: string;
  placeholderX: string;
  placeholderWhatsApp: string;
  placeholderEmail: string;
  fieldNotes: string;
  placeholderNotes: string;

  quoteSummaryTitle: string;
  quotePricingPolicy: string;
  quoteDemandLabel: string;
  quoteDemandHigh: string;
  quoteDemandStandard: string;
  quoteComplexityLabel: string;
  quoteComplexityHint: (qty: number, isPresale: boolean, isAbroad: boolean) => string;
  quoteAskX: string;
  quoteAskWhatsApp: string;
  xDraftCopiedToast: string;

  submitBooking: string;
  submittingBooking: string;
  validationName: string;
  validationContact: string;
  validationRound: string;
  validationFull: string;

  confirmHeading: string;
  confirmRefLabel: string;
  confirmCopy: string;
  confirmCopied: string;
  confirmCheckStatus: string;
  confirmAnother: string;
  confirmNextStep: string;

  lookupHeading: string;
  lookupLabel: string;
  lookupPlaceholder: string;
  lookupAction: string;
  lookupNotFound: string;
  lookupTryDemo: string;
  lookupAppointment: string;
  lookupQuoteNote: string;
  lookupNoNote: string;
  lookupNameOnTicket: string;
  lookupRound: string;
  lookupZone: string;
  lookupQty: string;

  bookingStatusLabel: Record<BookingStatus, string>;

  adminGateTitle: string;
  adminGateLabel: string;
  adminGatePlaceholder: string;
  adminGateUnlock: string;
  adminGateError: string;
  adminGateHint: string;
  adminTabOrders: string;
  adminTabRounds: string;
  adminTabShows: string;
  adminLock: string;
  adminFilterAll: string;
  adminEmptyOrders: string;
  adminOrderRef: string;
  adminOrderCustomer: string;
  adminOrderRound: string;
  adminOrderStatus: string;
  adminOrderQuoteNote: string;
  adminOrderAppointment: string;
  adminSave: string;
  adminSavedToast: string;
  adminSlotLimit: string;
  adminSlotsTaken: string;
  adminRoundOpen: string;
  adminRoundClosed: string;
  adminToggleOpen: string;
  adminDbModeSupabase: string;
  adminDbModeLocal: string;

  adminAddShowTitle: string;
  adminShowTitleEn: string;
  adminShowTitleTh: string;
  adminShowArtist: string;
  adminShowPromoter: string;
  adminShowVenueEn: string;
  adminShowVenueTh: string;
  adminShowDate: string;
  adminShowZones: string;
  adminShowZonesHint: string;
  adminShowFeatured: string;
  adminShowStatus: string;
  adminPresaleStartsAt: string;
  adminGeneralStartsAt: string;
  adminPresaleLimit: string;
  adminGeneralLimit: string;
  adminAddShowSubmit: string;
  adminShowAddedToast: string;
  adminShowValidation: string;

  dockX: string;
  dockWhatsApp: string;
  ticketsUnit: (qty: number) => string;
  footerNote: string;
  close: string;
  cancel: string;

  priceFromLabel: string;
  pricePerTicket: string;
  priceUnitLabel: string;
  priceTotalLabel: string;
  proceedToCheckout: string;
  adminShowBasePrice: string;

  checkoutHeading: string;
  checkoutBack: string;
  checkoutCardBrand: string;
  checkoutCardNumber: string;
  checkoutCardHolder: string;
  checkoutCardExpiry: string;
  checkoutCardCvv: string;
  checkoutPayAction: (formattedTotal: string) => string;
  checkoutProcessing: string;
  checkoutSecurityNote: string;
  checkoutDemoNote: string;
  checkoutSummaryTitle: string;
  checkoutCardBackLabel: string;
  checkoutCardValidThru: string;
  checkoutErrNumber: string;
  checkoutErrHolder: string;
  checkoutErrExpiry: string;
  checkoutErrCvv: string;
  checkoutReceiptHeading: string;
  checkoutPaidLabel: string;
  checkoutMethodLabel: string;
  checkoutBackEvents: string;
}

const th: CopyDict = {
  brand: 'BKK Ticket Press',
  navEvents: 'คอนเสิร์ต',
  navStatus: 'เช็กสถานะคิว',
  navAdmin: 'ผู้ดูแล',
  switchThemeLight: 'โหมดสว่าง',
  switchThemeDark: 'โหมดมืด',

  heroActionPrimary: 'จองคิวกดบัตร',
  heroActionSecondary: 'เช็กสถานะคิว',
  heroCardNameAssurance: 'บัตรออกเป็นชื่อลูกค้า',
  heroBothBuyers: 'รับทั้งในไทยและต่างประเทศ',
  heroLimitedSlots: 'จำนวนจำกัดต่อรอบ',
  heroCountdownLabel: 'นับถอยหลังเปิดขายรอบถัดไป',
  heroLiveNow: 'เปิดขายแล้ว',
  countdownDays: 'วัน',
  countdownHours: 'ชม.',
  countdownMinutes: 'นาที',
  countdownSeconds: 'วิ',
  heroPrevShow: 'งานก่อนหน้า',
  heroNextShow: 'งานถัดไป',

  statusOpen: 'เปิดรับคิว',
  statusSoon: 'เร็วๆ นี้',
  statusClosed: 'ปิดรับคิว',

  slotsLeftLabel: (left, limit) => `เหลือ ${left} / ${limit} คิว`,
  roundFull: 'คิวเต็มแล้ว',
  roundClosed: 'ยังไม่เปิดรับ',
  roundPresale: 'พรีเซล',
  roundGeneral: 'รอบทั่วไป',

  upcomingHeading: 'คอนเสิร์ตที่เปิดรับ',
  selectShow: 'เลือกงานนี้',
  selectedShow: 'กำลังเลือกอยู่',

  stepsHeading: 'ขั้นตอนการจอง',
  step1Title: 'กรอกฟอร์มจองคิว',
  step1Body: 'ระบุรอบที่ต้องการ โซนที่สนใจ และชื่อที่ใช้บนบัตร',
  step2Title: 'รอทีมยืนยันนัดหมาย',
  step2Body: 'ทีมตรวจสอบคิว แจ้งราคาค่าบริการ และยืนยันรอบให้ทางแชท',
  step3Title: 'ชำระหลังได้คิว',
  step3Body: 'โอนค่าบริการหลังได้รับยืนยันคิวของคุณแล้ว',

  bookingHeading: 'ฟอร์มขอใบเสนอราคาและจองคิว',
  estimatorTitle: 'สรุปรายละเอียดคิว',
  fieldConcert: 'คอนเสิร์ต',
  fieldRound: 'รอบการกดบัตร',
  fieldZone: 'โซนที่ต้องการ',
  fieldQty: 'จำนวนบัตร',
  fieldRegion: 'พื้นที่ลูกค้า',
  regionThailand: 'ประเทศไทย',
  regionAbroad: 'ต่างประเทศ',
  fieldPayment: 'รูปแบบการชำระค่าบัตร',
  paymentCardPress: 'กดด้วยบัตรเครดิต (ชื่อลูกค้า)',
  paymentBankAfter: 'ชำระหลังยืนยันคิว',
  fieldCustomerName: 'ชื่อ-นามสกุลบนบัตร',
  placeholderCustomerName: 'เช่น พิมพ์ชนก ใจดี / Pimchanok Jaidee',
  fieldContactChannel: 'ช่องทางติดต่อกลับ',
  fieldContactHandle: 'บัญชี X / เบอร์ WhatsApp / อีเมล',
  placeholderX: 'เช่น @yourhandle',
  placeholderWhatsApp: 'เช่น +254 798 169183',
  placeholderEmail: 'เช่น name@email.com',
  fieldNotes: 'รายละเอียดเพิ่มเติม (ถ้ามี)',
  placeholderNotes: 'ระบุลำดับโซนสำรอง หรือเวลาที่สะดวกให้ติดต่อกลับ',

  quoteSummaryTitle: 'ใบเสนอราคาตามรอบ',
  quotePricingPolicy: 'แจ้งค่าบริการหลังทีมตรวจสอบรอบและโซนผ่านฟอร์มหรือแชท ไม่เก็บมัดจำล่วงหน้า',
  quoteDemandLabel: 'ความต้องการรอบนี้',
  quoteDemandHigh: 'คิวแน่น',
  quoteDemandStandard: 'ปกติ',
  quoteComplexityLabel: 'เงื่อนไขคิว',
  quoteComplexityHint: (qty, isPresale, isAbroad) => {
    const parts = [`${qty} ใบ`, isPresale ? 'รอบพรีเซล' : 'รอบทั่วไป', isAbroad ? 'ลูกค้าต่างประเทศ' : 'ลูกค้าในไทย'];
    return parts.join(' · ');
  },
  quoteAskX: 'ทัก @erin_wang3 ทาง X',
  quoteAskWhatsApp: 'ทักถามราคาทาง WhatsApp',
  xDraftCopiedToast: 'คัดลอกข้อความแล้ว วางใน DM ของ @erin_wang3 ได้เลย',

  submitBooking: 'ส่งคำขอจองคิว',
  submittingBooking: 'กำลังบันทึกคำขอ...',
  validationName: 'กรุณากรอกชื่อ-นามสกุลที่จะใช้บนบัตร',
  validationContact: 'กรุณากรอกช่องทางติดต่อให้ครบถ้วน',
  validationRound: 'กรุณาเลือกรอบที่เปิดรับอยู่',
  validationFull: 'รอบนี้คิวเต็มแล้ว กรุณาเลือกรอบอื่นหรือทักแชทสอบถาม',

  confirmHeading: 'บันทึกคำขอจองคิวเรียบร้อย',
  confirmRefLabel: 'รหัสอ้างอิงคิว',
  confirmCopy: 'คัดลอกรหัส',
  confirmCopied: 'คัดลอกแล้ว',
  confirmCheckStatus: 'ดูสถานะคิวนี้',
  confirmAnother: 'จองคิวเพิ่ม',
  confirmNextStep: 'เก็บข้อมูลรหัสนี้ไว้เพื่อเช็กสถานะ ทีมจะติดต่อกลับเพื่อยืนยันนัดหมายและแจ้งค่าบริการ',

  lookupHeading: 'ตรวจสอบสถานะคิว',
  lookupLabel: 'รหัสอ้างอิงคิว',
  lookupPlaceholder: 'เช่น Q-TYN-042',
  lookupAction: 'ค้นหา',
  lookupNotFound: 'ไม่พบรหัสอ้างอิงนี้ กรุณาตรวจสอบอีกครั้งหรือสอบถามทีมทางแชท',
  lookupTryDemo: 'ลองรหัสตัวอย่าง',
  lookupAppointment: 'วันเวลานัดหมาย',
  lookupQuoteNote: 'ข้อความจากทีม / ค่าบริการ',
  lookupNoNote: 'รอทีมตรวจสอบและอัปเดตรายละเอียด',
  lookupNameOnTicket: 'ชื่อบนบัตร',
  lookupRound: 'รอบ',
  lookupZone: 'โซน',
  lookupQty: 'จำนวน',

  bookingStatusLabel: {
    requested: 'รอตรวจสอบ',
    confirmed: 'ยืนยันคิวแล้ว',
    quoted: 'แจ้งราคาแล้ว',
    completed: 'เสร็จสิ้น',
    cancelled: 'ยกเลิก',
  },

  adminGateTitle: 'เข้าสู่ระบบผู้ดูแล',
  adminGateLabel: 'รหัสผ่านผู้ดูแล',
  adminGatePlaceholder: 'กรอกรหัสผ่าน',
  adminGateUnlock: 'เข้าใช้งาน',
  adminGateError: 'รหัสผ่านไม่ถูกต้อง',
  adminGateHint: 'รหัสผ่านเริ่มต้น: bkk2026',
  adminTabOrders: 'คำขอจองคิว',
  adminTabRounds: 'รอบและจำนวนคิว',
  adminTabShows: 'เพิ่มคอนเสิร์ต',
  adminLock: 'ออกจากระบบ',
  adminFilterAll: 'ทั้งหมด',
  adminEmptyOrders: 'ยังไม่มีคำขอจองคิวในตัวกรองนี้',
  adminOrderRef: 'รหัสคิว',
  adminOrderCustomer: 'ลูกค้า',
  adminOrderRound: 'รอบ / โซน',
  adminOrderStatus: 'สถานะ',
  adminOrderQuoteNote: 'โน้ตแจ้งราคา / รายละเอียด',
  adminOrderAppointment: 'นัดหมาย',
  adminSave: 'บันทึก',
  adminSavedToast: 'บันทึกการเปลี่ยนแปลงแล้ว',
  adminSlotLimit: 'จำนวนคิวสูงสุด',
  adminSlotsTaken: 'จองแล้ว',
  adminRoundOpen: 'เปิดรับคิว',
  adminRoundClosed: 'ปิดรับคิว',
  adminToggleOpen: 'สลับเปิด/ปิด',
  adminDbModeSupabase: 'เชื่อมต่อ Supabase แล้ว',
  adminDbModeLocal: 'โหมดข้อมูลในเครื่อง',

  adminAddShowTitle: 'เพิ่มคอนเสิร์ตเปิดขายใหม่',
  adminShowTitleEn: 'ชื่องาน (EN)',
  adminShowTitleTh: 'ชื่องาน (TH)',
  adminShowArtist: 'ศิลปิน',
  adminShowPromoter: 'ผู้จัด / แท็ก',
  adminShowVenueEn: 'สถานที่ (EN)',
  adminShowVenueTh: 'สถานที่ (TH)',
  adminShowDate: 'วันแสดง',
  adminShowZones: 'โซนบัตร (คั่นด้วยจุลภาค)',
  adminShowZonesHint: 'เช่น VIP Standing, Seated A, Seated B',
  adminShowFeatured: 'แสดงในแบนเนอร์เด่นหน้าแรก',
  adminShowStatus: 'สถานะงาน',
  adminPresaleStartsAt: 'วันเวลาเริ่มพรีเซล',
  adminGeneralStartsAt: 'วันเวลาเริ่มรอบทั่วไป',
  adminPresaleLimit: 'จำนวนคิวพรีเซล',
  adminGeneralLimit: 'จำนวนคิวรอบทั่วไป',
  adminAddShowSubmit: 'เพิ่มคอนเสิร์ต',
  adminShowAddedToast: 'เพิ่มคอนเสิร์ตขึ้นหน้าแรกแล้ว',
  adminShowValidation: 'กรุณากรอกชื่องาน ศิลปิน และสถานที่ให้ครบ',

  dockX: 'X',
  dockWhatsApp: 'WhatsApp',
  ticketsUnit: (qty) => `${qty} ใบ`,
  footerNote: 'บริการรับกดบัตรคอนเสิร์ตในกรุงเทพฯ · รองรับลูกค้าทั้งในไทยและต่างประเทศ',
  close: 'ปิด',
  cancel: 'ยกเลิก',

  priceFromLabel: 'เริ่มต้น',
  pricePerTicket: 'ต่อใบ',
  priceUnitLabel: 'ราคาต่อใบ',
  priceTotalLabel: 'ยอดชำระรวม',
  proceedToCheckout: 'ไปหน้าชำระเงิน',
  adminShowBasePrice: 'ราคาเริ่มต้น (บาท)',

  checkoutHeading: 'ชำระเงินผ่านบัตรธนาคาร',
  checkoutBack: 'กลับไปแก้ไขข้อมูล',
  checkoutCardBrand: 'ประเภทบัตร',
  checkoutCardNumber: 'หมายเลขบัตร',
  checkoutCardHolder: 'ชื่อบนบัตร',
  checkoutCardExpiry: 'วันหมดอายุ',
  checkoutCardCvv: 'รหัส CVV',
  checkoutPayAction: (total) => `ชำระเงิน ${total}`,
  checkoutProcessing: 'กำลังดำเนินการชำระเงิน...',
  checkoutSecurityNote: 'รองรับเฉพาะบัตร VISA และ Mastercard · ออกบัตรเป็นชื่อผู้ซื้อ',
  checkoutDemoNote: 'โหมดสาธิต: ไม่มีการตัดเงินจริงจากบัตรของคุณ',
  checkoutSummaryTitle: 'สรุปคำสั่งซื้อ',
  checkoutCardBackLabel: 'รหัสความปลอดภัย',
  checkoutCardValidThru: 'ใช้ได้ถึง',
  checkoutErrNumber: 'กรุณากรอกหมายเลขบัตร 16 หลัก',
  checkoutErrHolder: 'กรุณากรอกชื่อ-นามสกุลบนบัตร',
  checkoutErrExpiry: 'กรุณากรอกวันหมดอายุแบบ MM/YY',
  checkoutErrCvv: 'กรุณากรอกรหัส CVV 3–4 หลัก',
  checkoutReceiptHeading: 'ชำระเงินเรียบร้อยแล้ว',
  checkoutPaidLabel: 'ยอดที่ชำระ',
  checkoutMethodLabel: 'วิธีชำระเงิน',
  checkoutBackEvents: 'กลับหน้าคอนเสิร์ต',
};

const en: CopyDict = {
  brand: 'BKK Ticket Press',
  navEvents: 'Events',
  navStatus: 'Check status',
  navAdmin: 'Admin',
  switchThemeLight: 'Light mode',
  switchThemeDark: 'Dark mode',

  heroActionPrimary: 'Request slot',
  heroActionSecondary: 'Check status',
  heroCardNameAssurance: 'Issued in customer’s name',
  heroBothBuyers: 'Thailand and abroad',
  heroLimitedSlots: 'Limited per round',
  heroCountdownLabel: 'Next sale goes live in',
  heroLiveNow: 'Sale live',
  countdownDays: 'd',
  countdownHours: 'h',
  countdownMinutes: 'm',
  countdownSeconds: 's',
  heroPrevShow: 'Previous show',
  heroNextShow: 'Next show',

  statusOpen: 'Open',
  statusSoon: 'Soon',
  statusClosed: 'Closed',

  slotsLeftLabel: (left, limit) => `${left} of ${limit} left`,
  roundFull: 'Full',
  roundClosed: 'Not open',
  roundPresale: 'Pre-sale',
  roundGeneral: 'General',

  upcomingHeading: 'Open shows',
  selectShow: 'Select show',
  selectedShow: 'Selected',

  stepsHeading: 'How to book',
  step1Title: 'Fill the booking form',
  step1Body: 'Choose your sale round, preferred zone, and name for the ticket.',
  step2Title: 'Wait for confirmation',
  step2Body: 'We confirm your slot, share the service fee quote, and lock your time.',
  step3Title: 'Pay after your turn',
  step3Body: 'Settle the service fee once your slot turn is confirmed.',

  bookingHeading: 'Request quote and slot',
  estimatorTitle: 'Queue summary',
  fieldConcert: 'Concert',
  fieldRound: 'Sale round',
  fieldZone: 'Preferred zone',
  fieldQty: 'Tickets',
  fieldRegion: 'Location',
  regionThailand: 'Thailand',
  regionAbroad: 'Abroad',
  fieldPayment: 'Ticket payment',
  paymentCardPress: 'Credit card press (customer name)',
  paymentBankAfter: 'Pay after turn confirmed',
  fieldCustomerName: 'Name on ticket',
  placeholderCustomerName: 'e.g. Pimchanok Jaidee',
  fieldContactChannel: 'Contact channel',
  fieldContactHandle: 'X handle / WhatsApp / Email',
  placeholderX: 'e.g. @yourhandle',
  placeholderWhatsApp: 'e.g. +254 798 169183',
  placeholderEmail: 'e.g. name@email.com',
  fieldNotes: 'Notes (optional)',
  placeholderNotes: 'Backup zones or preferred contact time',

  quoteSummaryTitle: 'Quote by request',
  quotePricingPolicy: 'Service fees are quoted via booking form or DM after checking round demand. No deposit upfront.',
  quoteDemandLabel: 'Round demand',
  quoteDemandHigh: 'High',
  quoteDemandStandard: 'Standard',
  quoteComplexityLabel: 'Selection',
  quoteComplexityHint: (qty, isPresale, isAbroad) => {
    const parts = [
      qty === 1 ? '1 ticket' : `${qty} tickets`,
      isPresale ? 'Pre-sale' : 'General sale',
      isAbroad ? 'International buyer' : 'Thailand buyer',
    ];
    return parts.join(' · ');
  },
  quoteAskX: 'DM @erin_wang3 on X',
  quoteAskWhatsApp: 'Ask fee on WhatsApp',
  xDraftCopiedToast: 'Draft copied — paste it into DM with @erin_wang3',

  submitBooking: 'Submit request',
  submittingBooking: 'Submitting...',
  validationName: 'Enter the full name to appear on the ticket.',
  validationContact: 'Enter a valid X handle, WhatsApp number, or email.',
  validationRound: 'Choose an open sale round.',
  validationFull: 'This round is full. Pick another round or message us.',

  confirmHeading: 'Booking request received',
  confirmRefLabel: 'Reference code',
  confirmCopy: 'Copy code',
  confirmCopied: 'Copied',
  confirmCheckStatus: 'Check this booking',
  confirmAnother: 'New request',
  confirmNextStep: 'Save this code to track your turn. Our team will message you with the quote and confirmation.',

  lookupHeading: 'Check booking status',
  lookupLabel: 'Reference code',
  lookupPlaceholder: 'e.g. Q-TYN-042',
  lookupAction: 'Look up',
  lookupNotFound: 'No booking found for that code. Check the spelling or message us.',
  lookupTryDemo: 'Try sample code',
  lookupAppointment: 'Appointment',
  lookupQuoteNote: 'Team quote / note',
  lookupNoNote: 'Waiting for team review and quote.',
  lookupNameOnTicket: 'Name on ticket',
  lookupRound: 'Round',
  lookupZone: 'Zone',
  lookupQty: 'Tickets',

  bookingStatusLabel: {
    requested: 'Requested',
    confirmed: 'Confirmed',
    quoted: 'Quoted',
    completed: 'Completed',
    cancelled: 'Cancelled',
  },

  adminGateTitle: 'Admin access',
  adminGateLabel: 'Passcode',
  adminGatePlaceholder: 'Enter passcode',
  adminGateUnlock: 'Unlock',
  adminGateError: 'Incorrect passcode.',
  adminGateHint: 'Default passcode: bkk2026',
  adminTabOrders: 'Requests',
  adminTabRounds: 'Rounds & slots',
  adminTabShows: 'Add show',
  adminLock: 'Lock',
  adminFilterAll: 'All',
  adminEmptyOrders: 'No requests match this filter.',
  adminOrderRef: 'Ref',
  adminOrderCustomer: 'Customer',
  adminOrderRound: 'Round / zone',
  adminOrderStatus: 'Status',
  adminOrderQuoteNote: 'Quote / note',
  adminOrderAppointment: 'Appointment',
  adminSave: 'Save',
  adminSavedToast: 'Changes saved',
  adminSlotLimit: 'Slot limit',
  adminSlotsTaken: 'Taken',
  adminRoundOpen: 'Open',
  adminRoundClosed: 'Closed',
  adminToggleOpen: 'Toggle open',
  adminDbModeSupabase: 'Supabase connected',
  adminDbModeLocal: 'Browser storage',

  adminAddShowTitle: 'Add open show',
  adminShowTitleEn: 'Show title (EN)',
  adminShowTitleTh: 'Show title (TH)',
  adminShowArtist: 'Artist',
  adminShowPromoter: 'Promoter tag',
  adminShowVenueEn: 'Venue (EN)',
  adminShowVenueTh: 'Venue (TH)',
  adminShowDate: 'Event date',
  adminShowZones: 'Zones (comma-separated)',
  adminShowZonesHint: 'e.g. VIP Standing, Seated A, Seated B',
  adminShowFeatured: 'Feature in hero rotation',
  adminShowStatus: 'Status',
  adminPresaleStartsAt: 'Pre-sale go-live',
  adminGeneralStartsAt: 'General sale go-live',
  adminPresaleLimit: 'Pre-sale slot limit',
  adminGeneralLimit: 'General slot limit',
  adminAddShowSubmit: 'Add show',
  adminShowAddedToast: 'New show added to home page',
  adminShowValidation: 'Enter show title, artist, and venue.',

  dockX: 'X',
  dockWhatsApp: 'WhatsApp',
  ticketsUnit: (qty) => (qty === 1 ? '1 ticket' : `${qty} tickets`),
  footerNote: 'Bangkok concert ticket-pressing concierge · Thailand and abroad',
  close: 'Close',
  cancel: 'Cancel',

  priceFromLabel: 'From',
  pricePerTicket: 'per ticket',
  priceUnitLabel: 'Price per ticket',
  priceTotalLabel: 'Total',
  proceedToCheckout: 'Checkout',
  adminShowBasePrice: 'Base price (THB)',

  checkoutHeading: 'Bank card checkout',
  checkoutBack: 'Edit booking details',
  checkoutCardBrand: 'Card network',
  checkoutCardNumber: 'Card number',
  checkoutCardHolder: 'Cardholder name',
  checkoutCardExpiry: 'Expiry date',
  checkoutCardCvv: 'CVV',
  checkoutPayAction: (total) => `Pay ${total}`,
  checkoutProcessing: 'Processing payment...',
  checkoutSecurityNote: 'VISA and Mastercard accepted · Ticket issued in buyer’s name',
  checkoutDemoNote: 'Demo mode: no real charge is made to your card.',
  checkoutSummaryTitle: 'Order summary',
  checkoutCardBackLabel: 'Security code',
  checkoutCardValidThru: 'Valid thru',
  checkoutErrNumber: 'Enter a valid 16-digit card number.',
  checkoutErrHolder: 'Enter the cardholder name.',
  checkoutErrExpiry: 'Enter expiry date as MM/YY.',
  checkoutErrCvv: 'Enter a 3 or 4 digit CVV.',
  checkoutReceiptHeading: 'Payment confirmed',
  checkoutPaidLabel: 'Amount paid',
  checkoutMethodLabel: 'Card used',
  checkoutBackEvents: 'Back to shows',
};

export const dictionaries: Record<Locale, CopyDict> = { th, en };

export function formatEventDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === 'th' ? 'th-TH' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
