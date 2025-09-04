import React from "react";
import styled from "styled-components";

const Profile = styled.div`
    width: 35px;
    height: 35px;
    border-radius: 50%;
    font-size: 14px;
    font-weight: 500;
    background: linear-gradient(to right, rgba(228, 113, 180, 1), rgba(209, 86, 158, 1));
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
`;
const IconContainer = styled.div`
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(to right, rgba(99, 199, 237, 1), rgba(95, 180, 212, 1));
    overflow: hidden; /* Ensure the image stays within bounds */
`;

const NameSpan = styled.span`
    font-size: 15px;
    font-weight: 500;
`;
const GmailSpan = styled.span`
    font-size: 13px;
    font-weight: 500;
    color: rgba(148, 148, 148, 1);
`;
const SpanContainer = styled.div`
    display: flex;
    flex-direction: column;
    margin-left: 10px;
`;
const Hr = styled.hr`
    border: none;
    height: 0.5px;
    background-color: rgba(203, 213, 225, 1);
    margin: 20px auto;
`;
const CardContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;
const TimeContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
`;
const ProfileContainer = styled.div`
    display: flex;
    align-items: center;
`;
const TimeSpan = styled.span`
    font-size: 13px;
    font-weight: 400;
    color: rgba(148, 148, 148, 1);
`;
const Container = styled.div`
    font-family: 'Roboto';
    padding: 10px;
    border-radius: 6px;
    margin-bottom: 10px;
    border: 0.5px solid rgba(203, 213, 225, 1);
`;
const Div=styled.div`
    background: rgba(239, 239, 239, 1);
    border: 0.5px solid rgba(204, 204, 204, 1);
    border-radius: 6px;
    width: 100%;
    height: 113px;
    position: relative;

`;
const IMG=styled.img`
    position: absolute;
    top: 50%;
    left: 50%;
`
const FurtherActivitiesContainer = styled.div`
  
`;
const spanNOActivities=styled.span`
    width: 100%;
        color: rgba(148, 148, 148, 1);
        font-size: 15px;
        font-weight: 500;
        margin-block: 20px;
`;
const ActivityCard = styled.div`
    display: flex;
    align-items: center;
    margin-block: 30px;
    justify-content: space-between;
`;
const ActivityContainer = styled.div`
    margin-bottom: 10px;
`;
const Activitydiv=styled.div`
    display: flex;
`;
const ActivityIcon = styled.div`
    width: 35px;
    height: 35px;
    border-radius: 30%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ activityType }) =>
        activityType === "Viewed" ? "rgba(248, 178, 219, 0.5)" :
        activityType === "Opened link" ? "rgba(247, 190, 47, 0.3)" :
        activityType === "Seen Your Comment On" ? "rgba(99, 199, 237, 0.4)" :
        activityType === "Download" ? "rgba(76, 196, 202, 0.3)" :
        "rgba(203, 213, 225, 0.3)"}; 
    overflow: hidden; 
`;
const ActivityTitle=styled.div`
display: flex;
flex-direction: column;
margin-left: 5px;
`;
const ActivityAct=styled.div`
font-weight: 500;
font-size: 15px;
`;
const CommenterName=styled.div`
font-weight: 500;
font-size: 15px;
margin-bottom: 15px;
`;
const ActivityName=styled.div`
    font-weight: 400;
    font-size: 15px;
    color: rgba(87, 98, 114, 1);
`;
const ActivityTimeContainer=styled.div`
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-weight: 400;
`;
const Span=styled.span`
font-size: 12px;
font-weight: 400;
color: rgba(87, 98, 114, 1);
`;

const Comment=styled.div`
    border-radius: 20px 0px 20px 20px;
    padding: 15px 20px;
    border: 0.5px solid rgba(203, 213, 225, 1);
    background: rgba(240, 243, 249, 1);
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 10px;
`;
const Reply=styled.div`
    border-radius: 0px 20px 20px 20px;
    padding: 15px 20px;
    border: 0.5px solid rgba(203, 213, 225, 1);
    background: rgba(240, 243, 249, 1);
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 10px;

`;
const CommentContainer=styled.div`
    display: flex;
    width: 100%;
    gap: 10px;
    margin-block: 10px;
`;
const ActivityImg=styled.img`
    border: 0.5px solid rgba(204, 204, 204, 1);
    border-radius: 6px;
    width: 100%;
`;
const iconMap = {
    "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SalesProposalDoc.svg": "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SalesProposalDoc.svg",
    "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CommissionDoc.svg": "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SalesProposalDoc.svg",
    "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/LinkedInIcon.svg": "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/LinkedInIcon.svg",
  };
const CommentTimeContainer=styled.div`
    color: rgba(87, 98, 114, 0.7);
    font-size: 10px;
    font-weight: 500;
`;
const CommentSeen=styled.div`
    display: flex;
    gap: 4px;
    margin-top: 8px;
`;
const ReplySeen=styled.div`
    display: flex;
    gap: 4px;
    margin-top: 8px;
    flex-direction: row-reverse;
`;
const formatTime = (hr, min) => {
    const period = hr >= 12 ? "PM" : "AM";
    const formattedHour = hr % 12 || 12; // Convert 0 to 12 for 12 AM
    return `${formattedHour}:${min.toString().padStart(2, '0')} ${period}`;
};


export default function ActivitiesContainer() {
    const dummyUserData = [
        { id: 1, name: "Abdul Waheed", mail: "example@gmail.com" },
        { id: 2, name: "John Smith", mail: "example@gmail.com", userIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UserJohnIcon.svg" },
        { id: 3, name: "Emma Olivia", userIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UserEmmaIcon.svg" }
    ];

    const dummyActivitiesData = [
        { id: 1, userId: 1, minutes: 1, activities: [] },
        { id: 2, minutes: 1, },
        { id: 3, userId: 2, minutes: 1, 
          activities: [
            { act: "Viewed", name: 'Sales Proposal', Icon: 'SalesProposalDoc', time: { hr: 22, min: 40 } },
            { act: "Opened link", link: 'Your LinkedIn Profile', Icon: 'LinkedInIcon', time: { hr: 11, min: 23 } },
            { act: "Viewed", name: "Hi team, [replace with own]", time: { hr: 12, min: 12 } },
            { act: "Seen Your Comment On", on: "Sales Proposal", time: { hr: 8, min: 40 }, 
                comment: {
                    userId: 1, 
                    content: 'https:/example.com/',
                    date: { month: 'july', date: 9 }, 
                    time: { hr: 21, min: 53 },
                    replies: [
                        { userId: 2, content: 'Okay got it', date: { month: 'july', date: 9 }, time: { hr: 21, min: 53 } },
                        { userId: 3, content: 'See you tomorrow', date: { month: 'july', date: 9 }, time: { hr: 21, min: 53 } }
                    ]
                },  
            },
            { act: 'Viewed', name: 'sales commission agreement', Icon: 'CommissionDoc', time: { hr: 10, min: 12 } },
            { act: 'Download', name: 'Sales Proposal', Icon: 'SalesProposalDoc', time: { hr: 10, min: 12 } }
        ] }
    ];

    return dummyActivitiesData.map(user => {
        const userData = dummyUserData.find(u => u.id === user.userId) || null;
        const firstLetter = userData?.name ? userData.name.charAt(0).toUpperCase() : null;

        return (
            <Container key={user.id}>
                <CardContainer>
                    <ProfileContainer>
                        {userData?.userIcon ? (
                            <IconContainer>
                                <img src={userData.userIcon} alt="User Icon" width={35} height={35} />
                            </IconContainer>
                        ) : firstLetter ? (
                            <Profile>{firstLetter}</Profile>
                        ) : (
                            <IconContainer>
                                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UnknownIcon.svg"  alt="Unknown Profile" width={16} height='auto' />
                            </IconContainer>
                        )}
                        <SpanContainer>
                            <NameSpan>{userData?.name || "Unknown "} Entered</NameSpan>
                            <GmailSpan>{userData?.mail || "N/A"}</GmailSpan>
                        </SpanContainer>
                    </ProfileContainer>
                    <TimeContainer>
                        <TimeSpan>TIME SPENT</TimeSpan>
                        <NameSpan>{user.minutes}:00 min</NameSpan>
                    </TimeContainer>
                </CardContainer>
                <Hr />
                <FurtherActivitiesContainer>
                    {!user.activities || user.activities.length === 0 ? (
                        <spanNOActivities>No further activities</spanNOActivities>
                    ) : (
                        user.activities.map((activity, index) => {
                            const Icon = activity.act === "Viewed" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ViewedIcon.svg"
                                      : activity.act === "Seen Your Comment On" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SeenCommentIcon.svg"
                                      : activity.act === "Opened link" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/LinkIcon.svg"
                                      : activity.act === "Download" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DownloadIcon.svg" : null;
                            const ActivityIconComponent = iconMap[activity.Icon];
                            const commenterData=dummyUserData.find((user)=>user.id===activity.comment?.userId) || {};
                            
                            return (

                                <ActivityContainer key={index}>
                                    <ActivityCard>
                                        <Activitydiv>
                                            <ActivityIcon activityType={activity.act}>
                                                <img src={Icon} alt="Activity Icon" width={20} height={20} />
                                            </ActivityIcon>
                                            <ActivityTitle>
                                                <ActivityAct>{activity.act}</ActivityAct>
                                                <ActivityName>"{activity.name ?   // if name available
                                                                activity.name :  // then name
                                                                activity.on ?    // else if on available
                                                                activity.on :    // then  on
                                                                activity.link    // else link
                                                              }"
                                                </ActivityName>
                                            </ActivityTitle>
                                        </Activitydiv>
                                        <ActivityTimeContainer>
                                            <Span>{formatTime(activity.time.hr, activity.time.min)}</Span>
                                        </ActivityTimeContainer>
                                    </ActivityCard>
                                    {(activity.act === "Viewed" || activity.act === "Opened link" || activity.act === "Download") ?
                                        (ActivityIconComponent?
                                            (
                                                <ActivityImg src={ActivityIconComponent} alt ='activity image'/>

                                            ):
                                            (
                                                <Div>
                                                    <IMG src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageNotFound.svg"  alt='not found'/>
                                                </Div>
                                            )
                                        )
                                        :
                                        (<>
                                            <CommentContainer>
                                                <Comment>
                                                    <CommenterName>
                                                        { commenterData?.name }
                                                    </CommenterName>
                                                    <span>
                                                        {activity.comment.content}
                                                    </span>
                                                </Comment>
                                                <div>
                                                    {commenterData.Icon ?                                                    
                                                        (<IconContainer>
                                                            <img src={commenterData.Icon} alt="commenter icon" />
                                                        </IconContainer>)
                                                        :(
                                                        <Profile> {commenterData.name.charAt(0).toUpperCase()}</Profile>
                                                        )
                                                    }
                                                </div>
                                            </CommentContainer>
                                            <CommentSeen> 
                                                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GreenTickIcon.svg"  alt="green tick icon" width={12}/>
                                                <CommentTimeContainer> {activity.comment.date.date} {activity.comment.date.month} {activity.comment.time.hr}:{activity.comment.time.min} </CommentTimeContainer>

                                            </CommentSeen>
                                            {
                                                activity.comment.replies.map((reply)=>{
                                                        const replier=dummyUserData.find((user)=>user.id===reply.userId);
                                                        console.log(replier)
                                                        return<>
                                                            <CommentContainer>
                                                                <div>
                                                                {replier.userIcon ?                                                    
                                                                    (<IconContainer>
                                                                        <img src={replier.userIcon} alt="commenter icon" />
                                                                        </IconContainer>)
                                                                    :(
                                                                        <Profile> {replier.name.charAt(0).toUpperCase()}</Profile>
                                                                    )
                                                                    }
                                                                </div>
                                                                <Reply>
                                                                    <CommenterName>
                                                                        { replier?.name }
                                                                    </CommenterName>
                                                                    <span>
                                                                        {reply.content}
                                                                    </span>
                                                                </Reply>
                                               
                                                            </CommentContainer>
                                                            <ReplySeen> 
                                                                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GreenTickIcon.svg"  alt="green tick icon" width={12}/>
                                                                <CommentTimeContainer> {activity.comment.date.date} {activity.comment.date.month} {activity.comment.time.hr}:{activity.comment.time.min} </CommentTimeContainer>
                                                            </ReplySeen>
                                                        </>
                                                    })  
                                            }
                                            </>
                                            )
                                            
                                        
                                    }
                                </ActivityContainer>
                            );
                        })
                    )}
                </FurtherActivitiesContainer>
            </Container>
        );
    });
}