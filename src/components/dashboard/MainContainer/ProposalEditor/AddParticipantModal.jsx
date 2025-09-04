import React, { useState } from "react";
import styled from "styled-components";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  width: 37%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const ModalHeader = styled.h3`
  margin-bottom: 20px;
  color: #10898f;
`;
const ArrowDown = styled.img`
  height: 10px;
  width: 10px;
`;
const FormRow = styled.div`
  display: flex;
  gap: 0px 20px;
  width: 100%;
`;
const FormFieldWithLabel = styled.div`
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
`;
const Label = styled.label`
  margin-bottom: 5px;
  font-size: 14px;
  color: #aaaaaa;
`;

const Input = styled.input`
  width: 94%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  color: ${({ value }) =>
    value === ""
      ? "RGBA(170, 170, 170, 1)"
      : "black"}; /* Apply color based on selection */
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;


const ModalActions = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`;

const CancelButton = styled.button`
  padding: 8px 20px;
  background-color: #ddd;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

const SendInviteButton = styled.button`
  padding: 8px 20px;
  background-color: #10898f;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

const HalfInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;
export default function AddParticipantModal({closeModal, setUsers, users}){
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        role: "",
      });

      const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
      const handleAddUser = () => {
        if (formData.firstName && formData.lastName) {
          setUsers([...users, `${formData.firstName} ${formData.lastName}`]);
          setFormData({ firstName: "", lastName: "", email: "", role: "" });
          closeModal();
        }
      };
    return(
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              Add New Participant{" "}
              <ArrowDown src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowDownIcon.svg" alt="Toggle Dropdown" />
            </ModalHeader>
            <FormRow>
              <FormFieldWithLabel style={{ marginRight: "20px" }}>
                <Label>First Name</Label>
                <HalfInput
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </FormFieldWithLabel>
              <FormFieldWithLabel>
                <Label>Last Name</Label>
                <HalfInput
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </FormFieldWithLabel>
            </FormRow>
            <FormFieldWithLabel>
              <Label>Email</Label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </FormFieldWithLabel>
            <FormFieldWithLabel>
              <Label>Role</Label>
              <Select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
              >
                <option style={{ color: "RGBA(170, 170, 170, 1)" }} value="">
                  Select Role
                </option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </Select>
            </FormFieldWithLabel>
            <ModalActions>
              <CancelButton onClick={closeModal}>Cancel</CancelButton>
              <SendInviteButton onClick={handleAddUser}>
                Send Invite
              </SendInviteButton>
            </ModalActions>
          </ModalContent>
        </ModalOverlay>
      )
}