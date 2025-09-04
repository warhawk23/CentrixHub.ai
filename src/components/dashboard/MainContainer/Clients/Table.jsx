import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { setClientId } from "../../../../store/clientSlice";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  addFilter,
  removeFilter,
  addLabelFilter,
  removeLabelFilter,
} from "../../../../store/filterSlice";
import { toast, ToastContainer } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faPencil,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import "@fontsource/roboto";

// Styled components (No change here)
const Status = styled.button`
  width: 86px;
  color: #10898f;
  border-radius: 18px;
  background: rgb(248 248 248);
  font-size: 12px;
  padding-top: 3px;
  padding-bottom: 3px;
  cursor: pointer;
  border: 1px solid
    ${(props) => {
      switch (props.status) {
        case "New":
          return "#10898f";
        case "Contacted":
          return "#E39880";
        case "In Progress":
          return "#C72C88";
        case "Proposed":
          return "#2CC7AB";
        case "Negotiated":
          return "#2C9BC7";
        case "Deal":
          return "#EBBE24";
        case "Closed":
          return "#FF1414";
        default:
          return "transparent";
      }
    }};
  color: ${(props) => {
    switch (props.status) {
      case "New":
        return "#10898f";
      case "Contacted":
        return "#E39880";
      case "In Progress":
        return "#C72C88";
      case "Proposed":
        return "#2CC7AB";
      case "Negotiated":
        return "#2C9BC7";
      case "Deal":
        return "#EBBE24";
      case "Closed":
        return "#FF1414";
      default:
        return "transparent";
    }
  }};
`;
const Status2 = styled.button`
  padding-top: 3px;
  padding-bottom: 3px;
  width: 71px;
  cursor: pointer;
  background: rgb(248 248 248);
  border: 1px solid
    ${(props) => {
      switch (props.leads) {
        case "Hot":
          return "#B50300";
        case "Warm":
          return "#B55E00";
        case "Cold":
          return "#0074C1";
        default:
          return "transparent";
      }
    }};
  font-size: 12px;
  border-radius: 18px;
  color: ${(props) => {
    switch (props.leads) {
      case "Hot":
        return "#B50300";
      case "Warm":
        return "#B55E00";
      case "Cold":
        return "#0074C1";
      default:
        return "transparent";
    }
  }};
`;
const Source = styled.div`
  background: rgb(228, 226, 226);
  border-radius: 50%;
  padding: 6px 0px;
  display: flex;
  width: 29px;
  justify-content: center;
`;

const Tablee = styled.table`
  border-collapse: collapse;
  width: 100%;
  font-size: small;
  border: 1px solid #f2f4f7;
  font-family: Roboto;
  margin-right: 8px;

  td {
    padding: 8px;
  }
  tr {
    border-bottom: 1px solid rgb(242, 244, 247);
  }
  thead {
    color: gray;
    background-color: rgb(238, 238, 238);
  }
  tbody {
    background: white;
  }
`;

const Sourcetd = styled.td`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 49px;
`;

const EditButton = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: #10898f;
  height: 32px;
  background: white;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 12px;
  cursor: pointer;
  width: 60px;
`;
const ViewButton = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: #10898f;
  height: 32px;
  background: white;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 12px;
  cursor: pointer;
`;

const DeleteBtn1 = styled.button`
  outline: none;
  border: 1px solid #ff1414;
  color: #ff1414;
  height: 32px;
  background: white;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 12px;
  cursor: pointer;
  width: 75px;
`;
const DeleteBtn = styled.button`
  outline: none;
  border: 1px solid #ff1414;
  color: #ff1414;
  height: 32px;
  background: white;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 8px;
  cursor: pointer;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 30px;
  text-align: center;
  width: 600px;
  height: 320px;
`;

const ModalButton = styled.button`
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    opacity: 0.8;
  }
`;

const ConfirmButton = styled(ModalButton)`
  background: white;
  color: #10898f;
  border: 1px solid #10898f;
  border-radius: 6px;
  width: 165px;
  height: 37px;
  background-color: white;
  padding: 8px 26px;
`;

const CancelButton = styled(ModalButton)`
  border: 1px solid #f44336;
  border-radius: 6px;
  width: 165px;
  height: 37px;
  background-color: white;
  padding: 8px 35px;
  color: #f44336;
`;

const Primarydiv = styled.div`
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 50px;
`;

const Deleteiconn = styled.img`
  width: 81.99px;
  height: 77.52px;
  margin-top: -40px;
`;

const Firstheading = styled.h1`
  width: 180px;
  height: 48px;
  font-weight: 700;
  font-size: 32px;
  line-height: 48px;
  color: #ff1414;
  margin-left: 0px;
  position: relative;
  top: 16px;
  font-family: "Roboto";
`;

const Secondheading = styled.h2`
  width: 545px;
  height: 29px;
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  font-family: "Roboto";
  margin-left: -10px;
  position: relative;
  bottom: 20px;
`;

const Firstpara = styled.p`
  width: 760px;
  height: 21px;
  font-family: "Roboto";
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: black;
  position: relative;
  bottom: 45px;
`;

const Buttondiv = styled.div`
  background-color: white;
  margin-top: -30px;
  display: flex;
  flex-direction: row-reverse;
  justify-content: center;
`;

const Icondiv = styled.div`
  background-color: red;
  position: relative;
  top: -17px;
`;

const Crossimage = styled.img`
  width: 15.91px;
  height: 15.91px;
  float: right;
`;

const Table = ({ setViewContact, setEditContact }) => {
  const [visibleRow, setVisibleRow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { selectedFilters, labelFilters } = useSelector(
    (state) => state.filters
  );
  const [selectedRow, setSelectedRow] = useState(null);
  const [clients, setClients] = useState([]);
  const dispatch = useDispatch();
  // const [clientId, setClientId] = useState(null);
  const [loading, setLoading] = useState(true);
  const handleShow = (index) => {
    setVisibleRow(visibleRow === index ? null : index);
  };
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the = sign
    }
    return null;
  }
  useEffect(() => {
    // Fetch data from API when the component is mounted
    const fetchClients = async () => {
      try {
        const token = getCookie("jwt");
        if (!token) {
          toast.error("User is not authenticated. Please login.");
          return;
        }
        const response = await axios.get(
          "https://dev-backend.centrixhub.ai/api/clients", // Your API endpoint
          {
            headers: {
              Authorization: `Bearer ${token}`, // Attach JWT token
            },
            withCredentials: true, // Send cookies with request
          }
        );

        if (response.data.status === "success") {
          setClients(response.data.result); // Set client data in state
        } else {
          toast.error("Failed to fetch clients data.");
        }
      } catch (error) {
        console.error("Error fetching clients data:", error);
        toast.error("Error fetching clients. Please try again later.");
      } finally {
        setLoading(false); // Set loading to false after request completes
      }
    };

    fetchClients();
  }, []);
  const handleDeleteClick = (rowIndex) => {
    setSelectedRow(rowIndex);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      const token = getCookie("jwt");
      if (!token) {
        toast.error("User is not authenticated. Please login.");
        return;
      }

      const clientId = clients[selectedRow]._id; // Get the client ID from the selected row

      const response = await axios.delete(
        `https://dev-backend.centrixhub.ai/api/clients/${clientId}`, // API endpoint with client ID
        {
          headers: {
            Authorization: `Bearer ${token}`, // Attach JWT token
          },
          withCredentials: true, // Send cookies with request
        }
      );

      if (response.data.status === "success") {
        toast.success("Client deleted successfully!");
        // Remove the client from the clients list after deletion
        setClients((prevClients) =>
          prevClients.filter((_, index) => index !== selectedRow)
        );
      } else {
        toast.error("Failed to delete client. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting client:", error);
      toast.error("Error deleting client. Please try again later.");
    } finally {
      setIsModalOpen(false);
      setVisibleRow(null);
    }
  };

  const handleCancelDelete = () => {
    setIsModalOpen(false);
  };
  const handleViewClick = (clientId) => {
    setViewContact(true);
    dispatch(setClientId(clientId));
  };
  const handEditClient = (clientId) => {
    setEditContact(true);

    dispatch(setClientId(clientId));
  };
  const filteredClients = clients.filter((client) => {
    const matchesStatus =
      selectedFilters.length === 0 ||
      selectedFilters.some(
        (filter) => filter.toLowerCase() === client.status.toLowerCase()
      );
    const matchesLabel =
      labelFilters.length === 0 || labelFilters.includes(client.label);
    return matchesStatus && matchesLabel;
  });
  return (
    <>
      <Tablee>
        <thead>
          <tr>
            <td>Client Name</td>
            <td>Company Name</td>
            <td>Email</td>
            <td>Phone No.</td>
            <td width={80} style={{ paddingLeft: 27 + "px" }}>
              Status
            </td>
            <td width={80}>Leads Label</td>
            <td>Shared Proposal</td>
            <td>Source</td>
            <td></td>
          </tr>
        </thead>
        <tbody>
          {filteredClients.map((v, i) => (
            <React.Fragment key={v._id}>
              <tr
                style={{
                  backgroundColor: visibleRow === i ? "#f9f9f9" : "transparent", // Change color conditionally
                  borderBottom: visibleRow === i ? "none" : "1px solid #ccc", // Remove bottom border when expanded row is visible
                }} 
              > 
                <td onClick={() => handleViewClick(v._id)}>{v.clientName}</td>
                <td onClick={() => handleViewClick(v._id)}>{v.companyName}</td>
                <td onClick={() => handleViewClick(v._id)}>{v.email}</td>
                <td onClick={() => handleViewClick(v._id)}>{`+${v.phoneNo}`}</td>
                <td onClick={() => handleViewClick(v._id)}>
                  <Status status={v.status}>{v.status}</Status>
                </td>
                <td onClick={() => handleViewClick(v._id)}>
                  <Status2 leads={v.label}>{v.label}</Status2>
                </td>
                <td onClick={() => handleViewClick(v._id)}>Branding, designing</td>
                <Sourcetd onClick={() => handleViewClick(v._id)}>
                  <Source >
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/source.svg"   alt="source icon" />
                  </Source>
                </Sourcetd>
                <td onClick={() => handleShow(i)} style={{ cursor: "pointer" }}>
                  <FontAwesomeIcon icon={faEllipsisVertical} />
                </td>
              </tr>

              {visibleRow === i && (
                <tr
                  style={{
                    backgroundColor: "#f9f9f9", // Different shade for the expanded row
                  }}
                >
                  <td colSpan={8}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <div></div>
                      <div>
                        <DeleteBtn1 onClick={() => handleDeleteClick(i)}>
                          <img
                            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/delete-icon+copy.svg"  
                            alt="delete-icon"
                            style={{ marginRight: "14px" }}
                          />
                          Delete
                        </DeleteBtn1>
                        <EditButton onClick={() => handEditClient(v._id)}>
                          <FontAwesomeIcon
                            icon={faPencil}
                            style={{ marginRight: "10px" }}
                          />
                          Edit
                        </EditButton>
                        <ViewButton onClick={() => handleViewClick(v._id)}>
                          <FontAwesomeIcon
                            icon={faPlus}
                            style={{ marginRight: "10px" }}
                          />
                          View Contact
                        </ViewButton>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </Tablee>

      {isModalOpen && (
        <ModalOverlay>
          <ModalContent>
            
            <Icondiv>
              <Crossimage
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Cross-icon.svg"  
                alt="google"
                onClick={() => setIsModalOpen(false)}
              ></Crossimage>
              
            </Icondiv>
            
            <Primarydiv>
              <Deleteiconn src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Delete-icon.svg"   alt="google"></Deleteiconn>
              <Firstheading>Delete?</Firstheading>
              <Secondheading>
                Are you sure you want to delete the client's details?
              </Secondheading>
              <Firstpara>
                This action is permanent and cannot be reversed. All associated
                data will be permanently removed.
              </Firstpara>
            </Primarydiv>

            <Buttondiv>
              <ConfirmButton onClick={handleConfirmDelete}>Yes</ConfirmButton>
              <CancelButton onClick={handleCancelDelete}>Cancel</CancelButton>
              
            </Buttondiv>
            
          </ModalContent>
          
        </ModalOverlay>
      )}
    </>
  );
};

export default Table;
