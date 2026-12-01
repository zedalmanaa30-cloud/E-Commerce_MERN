import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useCart } from '../context/Cart/CartContext';
interface props{
  _id:string;
  title:string;
  price:string;
  image:string;
}
export default function ProductCard({_id,image,title,price}:props) {
  const {addItemToCart} = useCart();
  return (
    <Card sx={{ width:"100%"  }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="400"
        image = {image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          الالوان:اسود,ابيض,بيج
        </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          ل.س.ج{price}
        </Typography>

      </CardContent>
      <CardActions>
        <Button variant='contained' size="small" onClick={() => addItemToCart(_id)}>اضافة الى العربة </Button>
        
      </CardActions>
    </Card>
  );
}
