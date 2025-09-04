import styled from "styled-components";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
const proposals = [
  {
    id: 1,
    title: "Customer Satisfaction Survey",
    image: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Customer-satisfaction.svg"
      
  },
  {
    id: 2,
    title: "Training Evaluation Form",
    image:
     "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Training-evaluation.svg"
  },
  {
    id: 3,
    title: "Performance Reviews",
    image:
      "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Performance-review.svg"
  },
];

const Container = styled.div`
  padding: 1rem;
  font-family: Roboto;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.1rem;
`;

const Title = styled.h2`
  font-size: 0.825rem;
  font-weight: 600;
  color: #2d3748; /* Gray 800 */
`;

const ViewAllButton = styled.button`
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  color: #4a5568; /* Gray 600 */
  background: none;
  border: none;
  cursor: pointer;
  &:hover {
    color: #2d3748; /* Gray 800 */
  }
`;

const Grid = styled.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: 1fr;
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ProposalCard = styled.div`
  position: relative;
  padding: 0.35rem;
  width: 100%;
  height: 50vh;
`;

const ProposalImage = styled.img`
  width: 90%;
  height: 90%;
  object-fit: cover;
  border-radius: 0.5rem;
`;

const CustomerImage = styled.img`
  width: 100%;   // Set width as needed (100% here makes the image responsive)
  max-width: 400px; // Limit max-width
  height: auto;   // Maintain aspect ratio
  border-radius: 8px;  // Optional: Add rounded corners
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin-left: -10px;

  `;

  const Traininge = styled.img`
    
    width: 100%;   // Set width as needed (100% here makes the image responsive)
  max-width: 400px; // Limit max-width
  height: auto;   // Maintain aspect ratio
  border-radius: 8px;  // Optional: Add rounded corners
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  



  `;

  const Performancer = styled.img`
    
    width: 100%;   // Set width as needed (100% here makes the image responsive)
  max-width: 400px; // Limit max-width
  height: auto;   // Maintain aspect ratio
  border-radius: 8px;  // Optional: Add rounded corners
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  




  `;

const ProposalsSection = () => (
  <Container>
    <Header>
      <Title>Your Proposals</Title>
    
      <ViewAllButton>
        View All <span style={{ marginLeft: "0.25rem" }}>→</span>
      </ViewAllButton>
    </Header>
    
    <Grid>
      {proposals.map((proposal) => (
        <ProposalCard key={proposal.id}>
        <CustomerImage></CustomerImage>
        <Traininge></Traininge>
        
        
          <CustomerImage src={proposal.image} alt={proposal.title} />
        </ProposalCard>
      ))}
    </Grid>
  </Container>
);

export default ProposalsSection;