import { motion } from 'framer-motion'
function Animation({ children }) {

    //! animation aro ege koral code 
        // const ref = useRef(null)

        // const isInView = useInView(ref,{once:true})
        // const mainControls = useAnimate()

        // useEffect(()=>{
        //     if(isInView){
        //         mainControls.start("visible")
        //     }
        // },[isInView])

    return (
        <div className='relative overflow-hidden'>
            <motion.div 
              variants={{
                hidden:{opacity:0,y:75},
                visible:{opacity:1,y:0}
              }}
            initial="hidden"
            animate="visible"
            transition={{duration:0.5,delay:0.25}}
            >
                {children}
            </motion.div>
        </div>
    )
}

export default Animation
