import BaseButton from "./components/StyledComponents/BaseButton";
import Card from "./components/StyledComponents/Card";

import StyledButton from "./components/StyledComponents/StyledButton";

function AppStyled() {
    return (
        <>
        <Card/>
            <hr/ >
            <BaseButton className="aa">baseButton</BaseButton>
            <StyledButton className="bb">StyledButton</StyledButton>
        </>
    );
}

export default AppStyled;