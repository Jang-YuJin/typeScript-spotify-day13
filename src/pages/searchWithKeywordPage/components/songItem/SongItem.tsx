import React from 'react'
import './SongItem.style.css'
import { Button } from '@mui/material';
import moment from 'moment';

interface SongItemProps {
    img: string | undefined;
    name: string | undefined;
    artist: string | undefined;
    duration: number | undefined;
    uri: string;
}
const SongItem = ({img, name, artist, duration, uri}: SongItemProps) => {
  const showMiniPlaylist = (uri: string): void => {

  };

  return (
    <div className='songItemContainer'>
        <img src={img ? img : '/noimg.png'} alt={name ? `${name} 곡 이미지` : 'Unknown'} className='songItemImg'></img>
        <div className='songItemInfoContainer'>
            <div className='songItemName'>{name ? name : 'Unknown'}</div>
            <div className='songItemArtist'>{artist ? artist : 'Unknown'}</div>
        </div>
        <div className='addSongBtnWrapper'>
          <Button className='addSongBtn' variant='outlined' onClick={() => showMiniPlaylist(uri)}>+</Button>
        </div>
        <div className='songItemDuration'>{duration ? moment(duration).format('mm:ss') : 'Unknown'}</div>
    </div>
  )
}

export default SongItem
