import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function Prayer({name,time="04:10",image}) {
  return (
    <Card sx={{marginBottom:"40px", maxWidth: 210 }}>
      <CardMedia
        sx={{
            height: 330,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            transform: 'translateY(-20px)'
        }}
        image={image}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <Typography variant="h2" sx={{ color: 'text.secondary' }}>
          {time}
        </Typography>
      </CardContent>
      
    </Card>
  );
}