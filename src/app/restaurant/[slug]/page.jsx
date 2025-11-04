
import data from "@/data/restaurants.json"
import Image from "next/image"
import RestaurantHeader from "@/components/RestaurantHeader/RestaurantHeader"
import MenuItem from "@/components/MenuItem/MenuItem"
import { notFound } from "next/navigation"

export default async function RestaurantPage({params}) {

  const { slug } = await params
  const r = data.restaurants.find(x => x.slug === slug)

  if (!r){
    return notFound()
  }

  return (
    <>
        <div className="heroImage">
            <Image
            src = {r.image}
            alt = {r.name}
            fill
            className="image"
            />

        </div>

        <div className="mainWrapper">
            <div className="contentWrapper">
                <RestaurantHeader name={r.name}/>

                <div className="menu">
                    <section>
                        <h3 className="sectionTitle">ENTRÉES</h3>
                        {r.menu.entrées.map((item,index)=> (
                        <MenuItem key={index} item={item} index={index}/>
                        ))}
                        
                    </section>
                                        <section>
                        <h3 className="sectionTitle">PLATS</h3>
                        {r.menu.plats.map((item,index)=> (
                        <MenuItem key={index} item={item} index={index}/>
                        ))}
                        
                    </section>
                                        <section>
                        <h3 className="sectionTitle">DESSERTS</h3>
                        {r.menu.desserts.map((item,index)=> (
                        <MenuItem key={index} item={item} index={index}/>
                        ))}
                        
                    </section>

                    <button className="orderButton">Commander</button>
                </div>
            </div>
        </div>
        
    </>


    
  )
}