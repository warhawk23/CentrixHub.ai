import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Reorder } from "framer-motion";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import {
  faArrowDownUpAcrossLine,
  faBars,
  faEllipsisH,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import VerticalLinearStepper from "./Stepper";
import Inbox from "./Inbox";
import History from "./History";
import { useDispatch } from "react-redux";
import { setChatId } from "../../../../store/clientSlice";

const FormContainer = styled.div`
  font-family: Roboto;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  margin: 0 auto;
  max-width: 100%;
`;
const HeaderIcon = styled.div`
  background: #10898f;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  background: #10898f;
  height: 90px;
`;

const FormTitle = styled.div`
  font-size: 1rem;
  font-weight: bold;
  margin: 0;
  height: 22px;
  display: flex;
  margin-top: 4px;
`;

// const CloseIcon = styled(FontAwesomeIcon)`
//   font-size: 1.2rem;
//   cursor: pointer;
// `;

const FieldsContainer = styled(Reorder.Group)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  list-style-type: none;
  padding-left: 20px !important;
`;

const Icons = styled.img`
  margin-right: 16px;
  height: 12px;
  width: 13px;
`;
const BarIcon = styled(FontAwesomeIcon)`
margin-right :16px;
color : lightgray;
`;
const DraggableField = styled.div`
  display: flex;
  flex-direction: column;
  position: relative; /* Needed to position the icon */
  margin-bottom: 16px; /* Add spacing between fields */
`;

const ColumnDiv = styled.div`
  width: 80%;
`;
const SecondColumn = styled.div`
  padding-top: 30px;
  padding-right: 12px;
`;
const NavbarIcons = styled.div`
  background: white;
  display: flex;
  width: 46px;
  cursor: pointer;
  margin-top: 24px;
  padding: 8px 12px;
  border-radius: 23px;
  padding-right: 10px;
`;
const WrapIcons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-right: 22px;
`;
const CreatedBy = styled.div`
  margin-left: 122px;
  color: gray;
  font-size: small;
  padding-top: 4px;
`;
const ClienComp = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: white;
  height: 30px;
  background: #10898f;
  font-size: smaller;
  margin-left: 8px;
  cursor: pointer;
  width: 66px;
  font-size: small;
  margin-right: 22px;
  margin-top: 22px;
`;
const ProposalList = styled.div`
  font-size: small;
  margin-top: 18px;
  padding-bottom: 16px;
`;
const HistoryIcon = styled.div`
  height: 100vh;
  position: fixed;
  top: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  width: 100%;
  font-family: Roboto;
`;
const InboxIcon = styled.div`
  height: 100vh;
  position: fixed;
  top: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  width: 100%;
  font-family: Roboto;
`;
const GlobalStyle = createGlobalStyle`
.flag-dropdown {
    background-color: white !important;
  }
`;

const ViewContact = ({ setViewContact, setEditContact }) => {
  const [formData, setFormData] = useState({
    name: "",
    status: "",
    email: "",
    companyName: "",
    label: "",
    industry: "",
    size: "",
    contact: "",
  });
  const [formArray, setFormArray] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [history, setHistory] = useState(false);
  const [inbox, setInbox] = useState(false);
  const [clientData, setClientData] = useState(null);
  const clientUserName = useSelector((state) => state.username.clientName);
  const [isLoading, setIsLoading] = useState(true);
  const [additionalFieldsData, setAdditionalFieldsData] = useState([]);
  const [projectFieldsData, setProjectFieldsData] = useState([]);
  const [isError, setIsError] = useState(false);
  const clientId = useSelector((state) => state.client.clientId);
  const dispatch = useDispatch()
  const [fields, setFields] = useState([
    { id: 1, type: "text", name: "name", text: "Name", source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg" },
    {
      id: 2,
      type: "text",
      name: "status",
      text: "Status",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg",
    },
    { id: 3, type: "text", name: "email", text: "Email", source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg" },
    {
      id: 4,
      type: "text",
      name: "label",
      text: "Label",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg",
    },
    {
      id: 5,
      type: "text",
      name: "companyName",
      text: "Company Name",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
    },
    { id: 6, type: "phone", name: "contact", text: "Contact", source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+302.svg" },
    {
      id: 7,
      type: "text",
      name: "industry",
      text: "Industry",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg",
    },
    {
      id: 8,
      type: "text",
      name: "size",
      text: "Size",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg",
    },
  ]);
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the `=` sign
    }
    return null;
  }
  const [historyData, setHistoryData] = useState([]);
  const fetchHistoryData = async () => {
    const token = getCookie("jwt");
    if (!token) {
      alert("User is not authenticated. Please login.");
      return;
    }

    try {
      const response = await axios.get(
        `https://dev-backend.centrixhub.ai/api/historys/${clientId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      const data = response.data.result;
      setHistoryData(data);
      console.log("This is History Data", data);
    } catch (error) {
      console.error("Error fetching history data:", error);
    }
  };

  useEffect(() => {
    fetchHistoryData();
  }, [clientId]);
  useEffect(() => {
    const fetchClientDetails = async () => {
      try {
        const token = getCookie("jwt");
        if (!token) {
          toast.error("User is not authenticated. Please login.");
          return;
        }

        const response = await axios.get(
          `https://dev-backend.centrixhub.ai/api/clients/${clientId}`, // Use clientId here
          {
            headers: {
              Authorization: `Bearer ${token}`, // Attach JWT token
            },
            withCredentials: true, // Send cookies with request
          }
        );

        if (response.data.status === "success") {
          // console.log(response.data.result);
          setClientData(response.data.result); // Update state with fetched data
          setAdditionalFieldsData(response.data.result.fieldOptions);
          setProjectFieldsData(response.data.result.projectDetails)
          console.log(response.data);
        } else {
          toast.error("Failed to fetch client data.");
        }
      } catch (error) {
        toast.error("An error occurred while fetching client data.");
        console.error(error);
      }
    };

    if (clientId) {
      fetchClientDetails();
    }
  }, [clientId]);

  useEffect(() => {
    if (clientData) {
      setFormData({
        name: clientData.clientName || "",
        status: clientData.status || "",
        email: clientData.email || "",
        companyName: clientData.companyName || "",
        label: clientData.label || "",
        industry: clientData.industry || "",
        size: clientData.size || "",
        contact: clientData.phoneNo || "",
      });
    }
  }, [clientData]);

  if (isError) {
    return <div>Error fetching client data.{clientId}</div>;
  }

  function showHistory() {
    setHistory(true);
  }
  const showInbox =async()=> {
    setInbox(true);
    try {
      // Replace with dynamic IDs if available from user context or props
      const senderId = localStorage.getItem('senderId'); // Replace with logged-in user ID
      const receiverId = clientId; // Replace with selected chat user ID

      // Prepare the payload
      const payload = {
        senderId,
        receiverId,
      };

      // Send the POST request using Axios
      const response = await axios.post(`https://dev-backend.centrixhub.ai/api/chats`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        console.log("Chat created successfully:", response.data);
        dispatch(setChatId(response.data.result._id))
        toast.success(response.data.message)
        
      } else {
        console.error("Failed to create chat:", response.data.message);
      }
    } catch (error) {
      console.error("Error creating chat:", error.response?.data || error.message);
    }
  }


  return (
    <>
      {clientData ? (
        <FormContainer>
          <HeaderIcon>
            <WrapIcons>
              <div></div>
              <NavbarIcons>
                <div style={{ paddingLeft: 3 + "px" }} onClick={showHistory}>
                  <img
                    src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/clock.svg"
                    alt="clockIcon"
                    style={{ width: 14 + "px" }}
                  />
                </div>
                <div style={{ paddingLeft: 12 + "px" }} onClick={showInbox}>
                  <img
                    src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/inbox.svg"
                    alt="inboxIcon"
                    style={{ width: 14 + "px" }}
                  />
                </div>
              </NavbarIcons>
            </WrapIcons>
          </HeaderIcon>
          <Header>
            <FormTitle>
              <img
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/person.svg"
                alt=""
                style={{
                  width: 110 + "px",
                  height: 110 + "px",
                  marginTop: 26 + "px",
                  marginLeft: 12 + "px",
                }}
              />
              <span
                style={{
                  fontSize: "larger",
                  color: "white",
                  marginTop: 54 + "px",
                }}
              >
                {clientData.clientName}
              </span>
            </FormTitle>
          </Header>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <CreatedBy>
              {historyData.length>0 ? 'Updated': 'Created'} by {localStorage.getItem("name")} on{" "}
              {new Date(clientData.createdAt).toLocaleDateString("en-US", {
                month: "2-digit",
                day: "2-digit",
                year: "numeric",
              })}
            </CreatedBy>
            <ClienComp
              primary
              onClick={() => {
                setViewContact(false);
                setEditContact(true);
              }}
            >
              Edit
            </ClienComp>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <ColumnDiv>
              <FieldsContainer
                values={fields}
                style={{ listStyleType: "none", padding: 0 }}
              >
                {fields.map((field) => (
                  <div key={field.id} value={field}>
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id !== 2 && (
                          <>
                            <Icons src={field.source} />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}

                        {field.id === 2 && (
                          <>
                            <BarIcon
                              icon={faBars}
                              style={{ color: isDropdownOpen ? "#C72C88" : "" }}
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}
                      </div>
                      {field.type === "phone" ? (
                        <div
                          style={{
                            border: 1 + "px solid lightgrey",
                            width: 88.99 + "%",
                            borderRadius: 4 + "px",
                          }}
                        >
                          <GlobalStyle />
                          <PhoneInput
                            country={"pk"}
                            value={formData[field.name]}
                            disableDropdown
                            disabled
                            placeholder="+92 XXXXX XXXXX"
                            inputStyle={{
                              padding: "0px 45px",
                              width: "100%",
                              border: "none",
                              fontSize: "small",
                              outline: "none",
                              color: "black",
                            }}
                          />
                        </div>
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          readOnly
                          required
                          style={{
                            padding: "8px 8px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                            width: "85%",
                            fontSize: "small",
                            outline: "none",
                          }}
                        />
                      )}
                    </DraggableField>
                  </div>
                ))}
                {additionalFieldsData.map((field) => (
                  <div key={field.id} value={field}>
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id !== 2 && field.id >= 1 && field.id <= 8 && (
                          <>
                            <Icons src={field.source} />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}

                        {field.id === 2 && (
                          <>
                            <BarIcon
                              icon={faBars}
                              style={{ color: isDropdownOpen ? "#C72C88" : "" }}
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}
                        {field.id >= 9 && (
                          <>
                            <Icons src={field.icon} />
                            <span style={{ fontSize: "small" }}>
                              {field.title}
                            </span>
                          </>
                        )}
                      </div>
                      {field.type === "phone" ? (
                        <div
                          style={{
                            border: 1 + "px solid lightgrey",
                            width: 88.99 + "%",
                            borderRadius: 4 + "px",
                          }}
                        >
                          <GlobalStyle />
                          <PhoneInput
                            country={"pk"}
                            value={formData[field.name]}
                            disableDropdown
                            disabled
                            placeholder="+92 XXXXX XXXXX"
                            inputStyle={{
                              padding: "0px 45px",
                              width: "100%",
                              border: "none",
                              fontSize: "small",
                              outline: "none",
                              color: "black",
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "8px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                            width: "85%",
                            fontSize: "small",
                            position: "relative",
                            backgroundColor: "#fff",
                          }}
                        >
                          {Array.isArray(field.value) &&
                            field.value.map((val, index) => (
                              <span
                                key={index}
                                style={{
                                  backgroundColor: "#C72C88",
                                  color: "white",
                                  padding: "4px 8px",
                                  borderRadius: "4px",
                                  marginRight: "4px",
                                  fontSize: "small",
                                }}
                              >
                                {val}
                              </span>
                            ))}

                          {!Array.isArray(field.value) && (
                            <input
                              type={field.type}
                              name={field.name}
                              value={field.value}
                              readOnly
                              required
                              style={{
                                flex: 1,
                                border: "none",
                                outline: "none",
                                fontSize: "small",
                                backgroundColor: "transparent",
                                color: "black",
                              }}
                            />
                          )}
                        </div>
                      )}
                    </DraggableField>
                  </div>
                ))}
                
              </FieldsContainer>
            </ColumnDiv>
            <SecondColumn>
              <VerticalLinearStepper />
            </SecondColumn>
          </div>
          <div style={{ fontWeight: "bolder" }}>PROPOSAL DETAILS</div>
          
                <div style={{ display: "flex", justifyContent: "space-between" }}>
            <ColumnDiv>
              <FieldsContainer
                values={fields}
                style={{ listStyleType: "none", padding: 0 }}
              >
                {projectFieldsData.map((field) => (
                  <div key={field.id} value={field}>
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id !== 2 && field.id >= 1 && field.id <= 8 && (
                          <>
                            <Icons src={field.source} />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}

                        {field.id === 2 && (
                          <>
                            <BarIcon
                              icon={faBars}
                              style={{ color: isDropdownOpen ? "#C72C88" : "" }}
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        )}
                        {field.id >= 9 && (
                          <>
                            <Icons src={field.icon} />
                            <span style={{ fontSize: "small" }}>
                              {field.title}
                            </span>
                          </>
                        )}
                      </div>
                      {field.type === "phone" ? (
                        <div
                          style={{
                            border: 1 + "px solid lightgrey",
                            width: 88.99 + "%",
                            borderRadius: 4 + "px",
                          }}
                        >
                          <GlobalStyle />
                          <PhoneInput
                            country={"pk"}
                            value={formData[field.name]}
                            disableDropdown
                            disabled
                            placeholder="+92 XXXXX XXXXX"
                            inputStyle={{
                              padding: "0px 45px",
                              width: "100%",
                              border: "none",
                              fontSize: "small",
                              outline: "none",
                              color: "black",
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "8px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                            width: "85%",
                            fontSize: "small",
                            position: "relative",
                            backgroundColor: "#fff",
                          }}
                        >
                          {Array.isArray(field.value) &&
                            field.value.map((val, index) => (
                              <span
                                key={index}
                                style={{
                                  backgroundColor: "#C72C88",
                                  color: "white",
                                  padding: "4px 8px",
                                  borderRadius: "4px",
                                  marginRight: "4px",
                                  fontSize: "small",
                                }}
                              >
                                {val}
                              </span>
                            ))}

                          {!Array.isArray(field.value) && (
                            <input
                              type={field.type}
                              name={field.name}
                              value={field.value}
                              readOnly
                              required
                              style={{
                                flex: 1,
                                border: "none",
                                outline: "none",
                                fontSize: "small",
                                backgroundColor: "transparent",
                                color: "black",
                              }}
                            />
                          )}
                        </div>
                      )}
                    </DraggableField>
                  </div>
                ))}
                
              </FieldsContainer>
            </ColumnDiv>
            <SecondColumn>
            </SecondColumn>
          </div>
        </FormContainer>
      ) : (
        <p>Loading...</p>
      )}
      {history && (
        <HistoryIcon>
          <History historyData={historyData} setHistory={setHistory} />
        </HistoryIcon>
      )}
      {inbox && (
        <InboxIcon>
          <Inbox setInbox={setInbox} inbox ={inbox}  />
        </InboxIcon>
      )}
    </>
  );
};

export default ViewContact;
