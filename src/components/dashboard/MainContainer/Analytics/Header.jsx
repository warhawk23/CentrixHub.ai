// import React from "react";
// import styled from "styled-components";
// import Centrixhub_Logo from "./Assets/Logo.svg";
// import LeftArrowIcon from "./Assets/LeftArrowIcon.svg";
// import GraphIcon from "./Assets/GraphIcon.svg";
// import UserLoopIcon from "./Assets/UserLoopIcon.svg";
// import "@fontsource/roboto/300.css";
// import "@fontsource/roboto/400.css";
// import "@fontsource/roboto/500.css";
// import "@fontsource/roboto/700.css";

// const HeaderOuterContainer = styled.div`
//   display: flex;
//   margin: 0px;
//   width: 100%;
//   flex-direction: column;
// `;

// const TopHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   background: linear-gradient(90deg, #128d93, #1c5e63);
//   padding: 5px 15px;
//   color: white;
// `;

// const Logo = styled.img`
//   height: 35px;
//   width: auto;
// `;
// const TopHeaderIcon = styled.img`
//   height: 25px;
//   width: auto;
// `;
// const BottomHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background-color: white;
//   padding: 5px 20px;
// `;

// const Title = styled.div`
//   font-size: 1.25rem;
//   display: flex;
//   align-items: center;
//   font-weight: 600;
//   color: #333;
//   gap: 15px;
// `;

// const ButtonContainer = styled.div`
//   display: flex;
//   gap: 2px;
// `;

// const Button = styled.button`
//   border: 1px solid #ccc;
//   border-radius: 5px;
//   padding: 5px 15px;
//   font-size: 0.9rem;
//   cursor: pointer;
//   color: white;

//   &.share {
//     background-color: #10898f;
//     color: white;
//     border: 1px solid #10898f;

//     &:hover {
//       background-color: white;
//       color: #10898f;
//     }
//   }

//   &:nth-child(1) {
//     border: 1px solid #c72c88;
//     background-color: white;
//     color: #c72c88;
//     &:hover {
//       background-color: #c72c88;
//       color: white;
//     }
//   }

//   &:nth-child(2) {
//     background-color: #c72c88;
//     &:hover {
//       background-color: white;
//       color: #c72c88;
//     }
//   }

//   &:nth-child(3) {
//     border: 1px solid #10898f;
//     background-color: white;
//     display: flex;
//     align-items: center;
//     color: #10898f;
//     &:hover {
//       background-color: #10898f;
//       color: white;
//     }
//   }

//   &:nth-child(4) {
//     border: 1px solid #10898f;
//     background-color: white;
//     color: #10898f;
//     &:hover {
//       background-color: #10898f;
//       color: white;
//     }
//   }
// `;

// const LeftArrow = styled.img`
//   height: 14px;
//   width: auto;
//   cursor: pointer;
// `;

// const Header = () => {
//   return (
//     <>
//       <HeaderOuterContainer>
//         <TopHeader>
//           <div>
//             <Logo src={Centrixhub_Logo} alt="Centrixhub Logo" />
//           </div>
//           <div>
//             <TopHeaderIcon src={UserLoopIcon} alt="Centrixhub Logo" />
//             <TopHeaderIcon src={GraphIcon} alt="Centrixhub Logo" />
//           </div>
//         </TopHeader>
//         <BottomHeader>
//           <Title>
//             <LeftArrow src={LeftArrowIcon} alt="Back" />
//             Analytics
//           </Title>
//           <ButtonContainer>
//             <Button>Exit Analytics</Button>
//             <Button className="share">Share</Button>
//           </ButtonContainer>
//         </BottomHeader>
//       </HeaderOuterContainer>
//     </>
//   );
// };

// export default Header;
import React from "react";
import styled from "styled-components";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

// Container for the entire header
const HeaderOuterContainer = styled.div`
  display: flex;
  margin: 0px;
  width: 100%;
  flex-direction: column;
`;

const TopHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(90deg, #39c3ca, #1c5e63);
  padding: 10px 20px;
  color: white;
`;

const Logo = styled.img`
  height: 35px;
  width: auto;
`;

const TopHeaderIcon = styled.img`
  height: 25px;
  width: auto;
  margin-left: 20px;
  cursor: pointer;
`;

const BottomHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 10px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const LeftSideContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.div`
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
`;

const Subtitle = styled.div`
  font-size: 0.9rem;
  color: #888;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

const VerticalDivider = styled.div`
  height: 30px;
  width: 1px;
  background-color: #ccc;
`;

const Button = styled.button`
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 8px 15px;
  font-size: 1rem;
  cursor: pointer;
  color: white;
  font-weight: 500;

  &.share {
    background-color: #10898f;
    color: white;
    border: 1px solid #10898f;

    &:hover {
      background-color: white;
      color: #10898f;
    }
  }

  &:nth-child(1) {
    background-color: #c72c88;
    color: white;
    &:hover {
      background-color: white;
      color: #c72c88;
    }
  }

  &:nth-child(2) {
    border: 1px solid #10898f;
    background-color: white;
    color: #10898f;
    &:hover {
      background-color: #10898f;
      color: white;
    }
  }
`;

const LeftArrow = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
`;

const Header = () => {
  return (
    <HeaderOuterContainer>
      <TopHeader>
        <Logo src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg"  alt="Centrixhub Logo" />
        <div>
          <TopHeaderIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UserLoopIcon.svg"  alt="User Loop" />
          <TopHeaderIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GraphIcon.svg"  alt="Graph Icon" />
        </div>
      </TopHeader>
      <BottomHeader>
        <LeftSideContainer>
          <LeftArrow src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/LeftArrowIcon.svg"  alt="Back" />
          <TitleContainer>
            <Title>Analytics</Title>
            <Subtitle>Draft | USD 0.00 | Updated 10 minutes ago</Subtitle>
          </TitleContainer>
        </LeftSideContainer>
        <ButtonContainer>
          <Button>Exit Analytics</Button>
          <VerticalDivider />
          <Button className="share">Share</Button>
        </ButtonContainer>
      </BottomHeader>
    </HeaderOuterContainer>
  );
};

export default Header;
