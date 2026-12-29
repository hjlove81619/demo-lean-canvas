import { Link, useRouteError } from "react-router-dom";

function ErrorPage({res}) {
  console.log("import.meta. : " ,import.meta.env.DEV);  
  const error = useRouteError();
console.log("error : " ,error); 
    return (
        <div id="error-page">
          <div className="error-content">
            <h1>😔 앗, 문제가 발생했습니다!</h1>
            <div className="error-details">
              {error.state === 404 ? (
                <>
                  <h2>404 - 페이지를 찾을 수 없습니다</h2>
                  <p>요청하신 페이지가 존재하지 않습니다.</p>
                </>
              ) : 
              (
                 <>
                  <h2>예기치 않은 오류가 발생했습니다</h2>
                  <p>{error?.message || error?.statusText || '알 수 없는 오류'}</p>
                </>
              )}

            </div>
            <div className="error-actions">
              <Link to="/" className="home-link">
                🏠 홈으로 돌아가기
              </Link>
            </div>

             {/* 개발 모드에서 에러 상세 정보 표시 */}
            {import.meta.env.DEV && error?.error?.stack && (
              <details className="error-stack">
                <summary>개발자용 상세 정보</summary>
                <pre>{error?.error?.stack}</pre>
              </details>
             )}
          </div>
        </div>
    );
}

export default ErrorPage;