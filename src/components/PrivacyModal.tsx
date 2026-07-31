import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-gray-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 md:p-8 bg-gray-900 text-white flex items-center justify-between border-b border-gray-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand/20 text-brand flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">개인정보처리방침</h2>
                <p className="text-xs text-gray-400">사람사랑유학원 이용자 개인정보보호 규정</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body content */}
          <div className="p-6 md:p-10 overflow-y-auto space-y-8 text-sm md:text-base text-gray-700 leading-relaxed font-sans">
            <div className="p-5 bg-emerald-50/60 rounded-2xl border border-emerald-100/80 text-gray-700 leading-relaxed text-xs md:text-sm">
              사람사랑유학원(이하 "기관단체"라 합니다)이 운영을 하는 웹사이트로 개인정보 책임을 맡고 있습니다. 또한 영국아트유학은 사람사랑유학원이 운영을 하는 웹사이트로, 사람사랑유학원이 개인 정보 보험의 책임이 있음을 밝힙니다. 사람사랑유학원은 회원님의 개인정보를 중요시하며, 정보통신망 이용촉진 및 정보보호 등에 관한 법률, 개인정보보호법, 통신비밀보호법, 전기통신사업법 등 정보통신서비스제공자가 준수하여야 할 관련 법령상의 개인정보보호 규정을 준수하며, 관련 법령에 의거한 개인정보취급방침을 정하여 이용자 권익 보호에 최선을 다하고 있습니다.
            </div>

            {/* Table of Contents */}
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-gray-900 text-sm mb-3">목차</h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                <li>1. 수집하는 개인정보의 항목 및 수집방법</li>
                <li>2. 개인정보의 수집 및 이용목적</li>
                <li>3. 개인정보 공유 및 제공</li>
                <li>4. 개인정보의 취급위탁</li>
                <li>5. 개인정보의 보유 및 이용기간</li>
                <li>6. 개인정보 파기절차 및 방법</li>
                <li>7. 이용자 및 법정대리인의 권리와 그 행사방법</li>
                <li>8. 개인정보 자동 수집 장치의 설치/운영 및 거부</li>
                <li>9. 개인정보의 기술적/관리적 보호 대책</li>
                <li>10. 개인정보관리책임자 및 담당자 연락처</li>
                <li>11. 기타</li>
                <li>12. 고지의 의무</li>
              </ol>
            </div>

            <hr className="border-gray-100" />

            {/* Section 1 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                1. 수집하는 개인정보 항목 및 수집방법
              </h3>
              <div className="pl-4 space-y-3 text-xs md:text-sm">
                <div>
                  <h4 className="font-semibold text-gray-800">가. 수집하는 개인정보의 항목</h4>
                  <p className="text-gray-600 mt-1">
                    A. 기관단체는 회원가입, 원활한 고객상담, 각종 서비스의 제공을 위해 최초 회원가입 당시 아래와 같은 최소한의 개인정보를 필수항목으로 수집하고 있습니다.
                  </p>
                  <p className="text-gray-600 mt-1">
                    B. &lt;일반 회원가입&gt; - 성명, 성별, 생년월일, 이메일, 주소, 전화번호, 휴대전화번, 법정대리인 정보(만 14세 미만인 아동의 경우), 또한 각 학교에서 부모님 정보를 요구할시 법정대리인의 정보를 요구.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">나. 개인정보 수집방법</h4>
                  <p className="text-gray-600 mt-1">
                    사람사랑유학원은 다음과 같은 방법으로 개인정보를 수집합니다.
                  </p>
                  <ul className="list-disc pl-5 text-gray-600 mt-1 space-y-1">
                    <li>홈페이지 회원가입, 서면양식, 팩스, 전화, 상담 게시판, 이메일, SNS 메시지</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                2. 개인정보의 수집 및 이용 목적
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-1">
                <p>수집한 개인정보는 아래의 목적 이외의 용도로는 사용되지 않으며, 추가 이용이 필요한 경우에는 별도의 동의를 받는 조치를 취할 예정이다.</p>
                <p>가. 유학 상담과 유학 서비스(학교 지원)을 위해서 개인정보를 수집</p>
                <p>나. 고객이 수속서비스 : 비자, 항공권 예약, 픽업 예약, 보험 가입 등 유학 수속을 위한 목적</p>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                3. 개인정보의 공유 및 제공
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>
                  기관단체는 이용자들의 개인정보를 "2. 개인정보의 수집목적 및 이용목적"에서 고지한 범위내에서 사용하며, 이용자의 사전 동의 없이는 동 범위를 초과하여 이용하거나 원칙적으로 이용자의 개인정보를 외부에 공개하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>이용자들이 사전에 공개에 동의한 경우</li>
                  <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
                  <li>
                    파트너 유학원과의 요금 정산을 위해서 필요한 경우, 아래와 같은 정보를 제공한다.
                    <div className="mt-1 pl-3 border-l-2 border-gray-200 text-gray-500">
                      제공목적 : 유학서비스<br />
                      제공정보 : 영문성명, 생년월일, 지원학교, 지원 코스<br />
                      보유 기간 : 서비스 목적이 달성된 후 파기
                    </div>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                4. 개인정보의 취급위탁
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>가. 사람사랑유학원은 여러 유학 서비스를 위해서 여러 업체와 업무 체결을 하고 있으며, 고객의 요청에 따라서 기관에 정보를 제출하고 있다.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>항권예약을 위탁을 할 경우, 항공사에 제출</li>
                  <li>유학생 보험을 신청할 경우, 보험사에 제출</li>
                  <li>픽업 신청을 할 경우, 픽업 업체에 제출</li>
                </ul>
                <p>나. 사람사랑유학원은 고객님의 동의없이 고객님의 정보를 외부 업체에 위탁하지 않습니다. 향후 그러한 필요가 생길 경우, 위탁 대상자와 위탁 업무 내용에 대해 고객님에게 통지하고 필요한 경우 사전 동의를 받도록 하겠습니다.</p>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                5. 개인정보의 보유 및 이용기간
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-3">
                <p>이용자의 개인정보는 원칙적으로 개인정보의 수집 및 이용목적이 달성되면 지체 없이 파기합니다. 단, 다음의 정보에 대해서는 아래의 이유로 명시한 기간 동안 보존합니다.</p>
                
                <div>
                  <h4 className="font-semibold text-gray-800">가. 기관단체 내부 방침에 의한 정보보유 사유</h4>
                  <p className="pl-3 mt-1 text-gray-600">- 부정이용기록 보존 이유 : 부정 이용 방지 (보존 기간 : 1년)</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800">나. 관련법령에 의한 정보보유 사유</h4>
                  <p className="mt-1">
                    상법, 전자상거래 등에서의 소비자보호에 관한 법률 등 관계법령의 규정에 의하여 보존할 필요가 있는 경우 기관단체는 관계법령에서 정한 일정한 기간 동안 회원정보를 보관합니다. 이 경우 기관단체는 보관하는 정보를 그 보관의 목적으로만 이용하며 보존기간은 아래와 같습니다.
                  </p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>계약 또는 청약철회 등에 관한 기록 보존 이유 : (전자상거래 등에서의 소비자보호에 관한 법률) - 5년</li>
                    <li>대금결제 및 재화 등의 공급에 관한 기록 보존 이유 : (전자상거래 등에서의 소비자보호에 관한 법률) - 5년</li>
                    <li>전자금융 거래에 관한 기록 보존 이유 : (전자금융거래법) - 5년</li>
                    <li>소비자의 불만 또는 분쟁처리에 관한 기록 보존 이유 : (전자상거래 등에서의 소비자보호에 관한 법률) - 3년</li>
                    <li>본인확인에 관한 기록 보존 이유 : (정보통신망 이용촉진 및 정보보호 등에 관한 법률) - 6개월</li>
                    <li>웹사이트 방문기록 보존 이유 : (통신비밀보호법) - 3개월</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                6. 개인정보 파기절차 및 방법
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>이용자의 개인정보는 원칙적으로 개인정보의 수집 및 이용목적이 달성되면 지체 없이 파기합니다. 기관단체 개인정보 파기절차 및 방법은 다음과 같습니다.</p>
                <div>
                  <h4 className="font-semibold text-gray-800">가. 파기절차</h4>
                  <p className="mt-1">
                    회원님이 회원가입 등을 위해 입력하신 정보는 목적이 달성된 후 내부 방침 및 기타 관련 법령에 의한 정보보호 사유에 따라(보유 및 이용기간은 홈페이지 회원가입 기간중) 일정 기간 저장된 후 파기됩니다. 개인정보는 법률에 의한 경우가 아니고서는 보유되는 이외의 다른 목적으로 이용되지 않습니다.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">나. 파기방법</h4>
                  <p className="mt-1">
                    - 전자적 파일형태로 저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제합니다.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                7. 이용자 및 법정대리인의 권리와 그 행사방법
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>가. 이용자 및 법정 대리인은 언제든지 등록되어 있는 자신 혹은 당해 만 14세 미만 아동의 개인정보를 조회하거나 수정할 수 있으며, 기관단체의 개인정보의 처리에 동의하지 않는 경우 동의를 거부하거나 가입해지(회원탈퇴)를 요청하실 수 있습니다. 다만, 그러한 경우 서비스의 일부 또는 전부 이용이 어려울 수 있습니다.</p>
                <p>나. 이용자 혹은 만 14세 미만 아동의 개인정보 조회, 수정을 위해서는 '개인정보변경'(또는 '회원정보수정' 등)을, 가입해지(동의철회)를 위해서는 본인 확인 절차를 거치신 후 탈퇴요청이 가능합니다.</p>
                <p>다. 혹은 개인정보관리책임자에게 서면, 전화 또는 이메일로 연락하시면 지체 없이 조치하겠습니다.</p>
                <p>라. 이용자가 개인정보의 오류에 대한 정정을 요청하신 경우에는 정정을 완료하기 전까지 당해 개인정보를 이용 또는 제공하지 않습니다.</p>
                <p>마. 사람사랑유학원은 이용자 혹은 법정 대리인의 요청에 의해 해지 또는 삭제된 개인정보는 "5. 개인정보의 보유 및 이용기간"에 명시된 바에 따라 처리하고 그 외의 용도로 열람 또는 이용할 수 없도록 처리하고 있습니다.</p>
              </div>
            </section>

            {/* Section 8 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                8. 개인정보 자동 수집 장치의 설치/운영 및 거부에 관한 사항
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <div>
                  <h4 className="font-semibold text-gray-800">가. 쿠키란?</h4>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>기관단체는 개인화되고 맞춤화된 서비스를 제공하기 위해서 이용자의 정보를 저장하고 수시로 불러오는 '쿠키(cookie)'를 사용합니다.</li>
                    <li>쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 브라우저에게 보내는 아주 작은 텍스트 파일로 이용자 컴퓨터의 하드디스크에 저장됩니다. 이후 이용자가 웹 사이트에 방문할 경우 웹 사이트 서버는 이용자의 하드 디스크에 저장되어 있는 쿠키의 내용을 읽어 이용자의 환경설정을 유지하고 맞춤화된 서비스를 제공하기 위해 이용됩니다.</li>
                    <li>쿠키는 개인을 식별하는 정보를 자동적/능동적으로 수집하지 않으며, 이용자는 언제든지 이러한 쿠키의 저장을 거부하거나 삭제할 수 있습니다.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">나. 기관단체의 쿠키 사용 목적</h4>
                  <p className="mt-1">이용자들이 방문한 웹 사이트에 대한 방문 및 이용형태, 이용자 규모 등을 파악하여 이용자에게 최적화된 맞춤형 서비스를 제공하기 위해 사용합니다.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">다. 쿠키의 설치/운영 및 거부</h4>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>이용자는 쿠키 설치에 대한 선택권을 가지고 있습니다. 따라서 이용자는 웹브라우저에서 옵션을 설정함으로써 모든 쿠키를 허용하거나, 쿠키가 저장될 때마다 확인을 거치거나, 아니면 모든 쿠키의 저장을 거부할 수도 있습니다.</li>
                    <li>다만, 쿠키의 저장을 거부할 경우에는 로그인이 필요한 네이버 일부 서비스는 이용에 어려움이 있을 수 있습니다.</li>
                    <li>쿠키 설치 허용 여부를 지정하는 방법(Internet Explorer의 경우)은 다음과 같습니다:<br />
                      ① [도구] 메뉴에서 [인터넷 옵션]을 선택합니다.<br />
                      ② [개인정보 탭]을 클릭합니다.<br />
                      ③ [개인정보취급 수준]을 설정하시면 됩니다.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 9 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                9. 개인정보의 기술적/관리적 보호 대책
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>회사는 이용자들의 개인정보를 취급함에 있어 개인정보가 분실, 도난, 누출, 변조 또는 훼손되지 않도록 안전성 확보를 위하여 다음과 같은 기술적/관리적 대책을 강구하고 있습니다.</p>
                <div>
                  <h4 className="font-semibold text-gray-800">가. 개인정보 암호화</h4>
                  <p className="mt-1">이용자의 개인정보는 비밀번호에 의해 보호되며 암호화처리되어 있습니다. 회원 아이디(ID)의 비밀번호는 본인만이 알고 있으며, 개인정보의 확인 및 변경도 비밀번호를 알고 있는 본인에 의해서만 가능합니다.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">나. 해킹 등에 대비한 대책</h4>
                  <p className="mt-1">회사는 해킹이나 컴퓨터 바이러스 등에 의해 회원의 개인정보가 유출되거나 훼손되는 것을 막기 위해 최선을 다하고 있습니다. 개인정보의 훼손에 대비해서 자료를 수시로 백업하고 있고, 최신 백신프로그램을 이용하여 이용자들의 개인정보나 자료가 누출되거나 손상되지 않도록 방지하고 있습니다. 또한 웹방화벽 등을 이용하여 외부로부터의 무단 접근을 통제하고 있으며, 기타 시스템적으로 보안성을 확보하기 위한 가능한 모든 기술적 장치를 갖추려 노력하고 있습니다.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">다. 취급 직원의 최소화 및 교육</h4>
                </div>
              </div>
            </section>

            {/* Section 10 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                10. 개인정보관리책임자 및 담당자의 연락처
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-3">
                <p>사람사랑유학원은 고객의 개인정보를 보호하고 개인정보와 관련한 불만을 처리하기 위하여 아래와 같이 관련 부서 및 개인정보관리책임자를 지정하고 있습니다.</p>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-1">
                  <h4 className="font-bold text-gray-900">개인정보관리책임자</h4>
                  <p>성명 : 이선오</p>
                  <p>소속 : 사람사랑유학원</p>
                  <p>전화번호 : 02-566-9184~5</p>
                  <p>이메일 : <a href="mailto:seoul@peopleloving.co.kr" className="text-brand hover:underline">seoul@peopleloving.co.kr</a></p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">기타 개인정보침해에 대한 신고나 상담이 필요하신 경우에는 아래 기관에 문의하시기 바랍니다.</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>개인정보침해신고센터 (www.118.or.kr / 118)</li>
                    <li>정보보호마크인증위원회 (www.eprivacy.or.kr / 02-580-0533~4)</li>
                    <li>대검찰청 첨단범죄수사과 (www.spo.go.kr / 02-3480-2000)</li>
                    <li>경찰청 사이버테러대응센터 (www.ctrc.go.kr / 02-392-0330)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 11 */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                11. 기타
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600">
                <p>기관단체 홈페이지에 링크되어 있는 웹사이트들이 개인정보를 수집하는 행위에 대해서는 본 "기관단체 개인정보취급방침"이 적용되지 않음을 알려 드립니다.</p>
              </div>
            </section>

            {/* Section 12 */}
            <section className="space-y-3 pb-4">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-brand pl-3">
                12. 고지의 의무
              </h3>
              <div className="pl-4 text-xs md:text-sm text-gray-600 space-y-2">
                <p>현 개인정보취급방침 내용 추가, 삭제 및 수정이 있을 시에는 개정 최소 7일전부터 홈페이지의 '공지사항'을 통해 고지할 것입니다. 다만, 개인정보의 수집 및 활용, 제3자 제공 등과 같이 이용자 권리의 중요한 변경이 있을 경우에는 최소 30일 전에 고지합니다.</p>
                <div className="text-gray-500 pt-2 text-xs">
                  <p>- 공고일자 : 2012년 8월 27일</p>
                  <p>- 시행일자 : 2012년 9월 1일</p>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="p-4 md:p-6 bg-gray-50 border-t border-gray-100 flex justify-end shrink-0">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
            >
              닫기
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PrivacyModal;
