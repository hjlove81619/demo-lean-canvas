import { Form, useActionData, useNavigation } from "react-router-dom";

export async function action({request}) {
    const formData = await request.formData();
    console.log('formData : ',formData.get("name"))
    const contactData = {
        name : formData.get("name"),
        email : formData.get("email"),
        message : formData.get("message")
    }

    // API 호출 시뮬레이션
    await new Promise((res)=> setTimeout(() => res(), 100));
    //await new Promise((resolve) => setTimeout(resolve, 1000))
    // 실제로는 서버로 데이터를 전송
    console.log('Contact form submitted:', contactData)

    return {
        success : true,
        message : `감사합니다. ${contactData.name}님! 메세지가 성공적으로 전송되었습니다.`
    }
}

function Contact() {
    const actionData = useActionData();
    const navigation = useNavigation();

    console.log('actionData : ' , actionData)

    const isSubmitting =  navigation.state === 'submitting';



    
    return (
        <div className="contact">
            <h1>연락하기</h1>
            <p>궁금한 점이 있으시면 아래 양식을 통해 문의해주세요.</p>
            {/* action 결과 표시 */}
            {actionData?.success && (
                <div className="success-message">
                {actionData.message}
                </div>
            )}

            {/* React Router의 Form 컴포넌트 사용 */}
            <Form method="post" className="contact-form">
                <div className="form-group">
                    <label htmlFor="name">이름 <span className="required">*</span></label>
                    <input type="text" id="name" name="name" required placeholder="홍길동" disabled={isSubmitting} />
                </div>
                <div className="form-group">
                    <label htmlFor="email">이메일 <span className="required">*</span></label>
                    <input type="email" name="email" id="email" required placeholder="example@emai.com" disabled={isSubmitting}/>
                </div>
                <div className="form-group">
                    <label htmlFor="message">메세지 <span className="required">*</span></label>
                    <textarea id="message" name="message" rows="5" required placeholder="메세지를 입력해주세요.." disabled={isSubmitting}/>                    
                </div>
                <button type="submit" disabled={isSubmitting} className="submit-button"> {isSubmitting ? '전송 중...' : '메시지 보내기'}</button>
            </Form>
            <section className="contact-info">
                <h2>다른 연락 방법</h2>
                <ul>
                <li>📧 이메일: info@example.com</li>
                <li>📱 전화: 02-1234-5678</li>
                <li>📍 주소: 서울시 강남구</li>
                <li>⏰ 업무시간: 평일 9:00 - 18:00</li>
                </ul>
            </section>
        </div>
    );
}
export default Contact;