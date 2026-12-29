import { Outlet, useNavigation } from "react-router-dom";
import Navigation from "./Navigation";


export default function Layout() {
    const navigation = useNavigation();
    //console.log('navigation.state11 : ', navigation.state)

    
    return (
        <div className="layout">
            
            <Navigation/>

            {/* 페이지 전환 시 로딩 표시 */}
            {navigation.state === 'loading' && (
                <div className="loading-bar">
                    <div className="loading-progress" />
                </div>
                
            )}

            {/* <main className="main-content">
                * 자식 라우트가 여기에 렌더링됨 *
                <Outlet/>
            </main> */}

            <main className="container mx-auto px-4 py-16">
                <Outlet/>
            </main>
            
            <footer className="footer">
                <p>© 2024 React Router Data Mode 학습 프로젝트</p>
            </footer>
        </div>
    )
}