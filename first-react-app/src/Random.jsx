export default function Random(props){
     let otp=Math.round(Math.random() * 100);
    
     

     
    return (
        <div>
            <div style={{backgroundColor:"yellow"}}>
                <p style={{backgroundColor:"blue"}}>{otp} {props.name} days</p>
                <p style={{color:"black"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit ullam illum, ex blanditiis eaque minus officia quia necessitatibus harum fugit? Iure aperiam consequatur maiores dicta qui dignissimos corporis ipsam aliquam?</p>

                <img src="https://tse4.mm.bing.net/th/id/OIP.bMmxlteZxObW-fTAOvbMBwHaEc?rs=1&pid=ImgDetMain"></img>
            </div>
        </div>
        
       

    );
}
