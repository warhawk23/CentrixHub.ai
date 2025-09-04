import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Placeholder = styled.div`
  height: 8vh;
  color: #5d5d5d;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-align: center;
  background-color: #ececec;
  border: 1px solid #ececec;
`;

const StyledInput = styled.input`
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

const ChooseFileText = styled.span`
  padding: 12px 8px 8px 8px;
`;

const FileDetails = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 18vh;
  background-color: #f9f9f9;
`;

const VideoPreview = styled.video`
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
  border-radius: 4px;
`;

const ImgUploadRectangle = ({
  placeholder = "Click here to add a video",
  index,
  videoUrl,
  isCut,
  value,
  isCopied
}) => {

  useEffect(() => {
    return () => {
      if (videoUrl?.[index]) {
        URL.revokeObjectURL(videoUrl[index]);
      }
    };
  }, [videoUrl]);

  const renderVideo = (url) => {
    // Regex to check if the URL is a YouTube link
    const youtubeRegex = /(?:https?:\/\/(?:www\.)?youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S+&v=|\S+\/)?(\w+)|youtu\.be\/(\w+))/;
    const isYouTube = youtubeRegex.test(url);
    
    if (isYouTube) {
      // Extract YouTube video ID from URL
      const videoId = url.match(youtubeRegex)[1] || url.match(youtubeRegex)[2];
      
      // Embed YouTube using iframe
      return (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          frameBorder="0"
          allowFullScreen
          title="YouTube Video"
        />
      );
    } else {
      // If it's a regular video URL, use video tag
      return <VideoPreview src={url} controls autoPlay />;
    }
  };
  console.log('type of', videoUrl)
  return (
    <>
    {isCopied ? (
      <Placeholder hasFile={!!videoUrl}>
      {!(videoUrl[index] || value)? (
        <>
          <ChooseFileText hasFile={!!videoUrl}>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIconGrey.svg" alt="Upload Img" />
            </ChooseFileText>
          <span>{placeholder}</span>
          </>
      ) : (
        
        <FileDetails>
          {renderVideo(videoUrl[index] || value)} 
          </FileDetails>
      )}
    </Placeholder>
    )
    :isCut?
    (<Placeholder hasFile={!!videoUrl}>
      {!(videoUrl[index] || value)? (
        <>
          <ChooseFileText hasFile={!!videoUrl}>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIconGrey.svg" alt="Upload Img" />
            </ChooseFileText>
          <span>{placeholder}</span>
          </>
      ) : (
        
        <FileDetails>
          {renderVideo(videoUrl[index] || value)} 
        </FileDetails>
      )}
    </Placeholder>)
    :(
      
      <Placeholder hasFile={!!videoUrl}>
        {!videoUrl[index]? (
          <>
            <ChooseFileText hasFile={!!videoUrl}>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIconGrey.svg" alt="Upload Img" />
            </ChooseFileText>
            <span>{placeholder}</span>
          </>
        ) : (
          <FileDetails>
            {renderVideo(`${videoUrl[index]}`)} 
          </FileDetails>
        )}
      </Placeholder>)
    }
    </>
  );
};

export default ImgUploadRectangle;
