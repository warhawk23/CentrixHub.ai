import React from 'react';

import {Tablee} from './ProposalStyles'
const Table = () => {
  
  return (
    <>
      <Tablee>
        <thead>
          <tr>
            <td>Document Name</td>
            <td>Project Manager</td>
            <td>Created Date</td>
            <td>Participants</td>
            <td>Status</td>
            <td>Last Updated</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sales Leads</td>
            <td>John Pastor</td>
            <td>10/12/2024</td>
            <td className="participants">
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/participants.svg" alt="user" />
            </td>
            <td>
              <span className="status">DRAFT</span>
            </td>
            <td>10/12/2024</td>
          </tr>
          <tr>
            <td>Sales Report</td>
            <td>John Doe</td>
            <td>10/12/2024</td>
            <td className="participants">
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/participants.svg" alt="user" />
            </td>
            <td>
              <span className="status">COMPLETED</span>
            </td>
            <td>10/12/2024</td>
          </tr>
        </tbody>
      </Tablee>
    </>
  );
};

export default Table;
