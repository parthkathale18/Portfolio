
import Card from '../components/Card'
import { useRef } from 'react'
import { Globe } from "../components/globe"; 
import CopyEmailButton from '../components/CopyEmailButton'
import { Frameworks } from '../components/Frameworks';


const About = () => {
    const grid2Container = useRef();
  return (
    <section  id="about" className='c-space section-spacing'>
        <h2 className='text-heading'>About Me</h2>
        <div className='bg-gradient-to-r from-transparent
         via-neutral-700 to-transparent mt-12 h-[1px] w-full'/> 
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6
        md:auto-rows-[18rem] mt-12">
             
        {/* GRid 1  */}
        <div className='flex items-end grid-default-color grid-1'>
            <img src="images/coding-pov.png" className='absolute
            scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50
            md:inset-y-10 lg:scale-[2.5]'
            />
        
        <div className='z-10'>
          <p className='headtext'>Hi,I'm Parth Kathale</p>
          <p className='subtext text-justify'>
            Graduated engineering, survived Java, wrestled with machine learning, and built everything from 
            AI assistants to full-stack systems. I call it ‘turning complex problems into scalable solutions’—but really, 
            it’s just me arguing with code until it finally listens. 
         </p> 
        </div>
        <div className='absolute inset-x-0 pointer-events-none
        -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo'
        /> 
        </div>

        {/* Grid 2 */}
        <div className='grid-default-color grid-2'>
            <div ref={grid2Container} className="flex items-center justify-center
            w-full h-full">
                <p className="flex items-end text-5xl text-gray-500">
                    CODE IS CRAFT
                </p>

            <Card style={{ rotate: "75deg", top: "30%", left: "20%" }} text="GRASP" containerRef={grid2Container} />
            <Card style={{ rotate: "-30deg", top: "60%", left: "45%" }} text="SOLID" containerRef={grid2Container} />
            <Card style={{ rotate: "90deg", bottom: "30%", left: "70%" }} text="Frontend" containerRef={grid2Container} />
            <Card style={{ rotate: "-45deg", top: "55%", left: "0%" }} text="API" containerRef={grid2Container}/>
            <Card style={{ rotate: "20deg", top: "10%", left: "38%" }} text="Backend" containerRef={grid2Container}/>
            <Card 
            style={{ rotate: "30deg", top: "70%", left: "70%" }}
             image="images/csharp-pink.png" containerRef={grid2Container}/>

              <Card 
            style={{ rotate: "-45deg", top: "70%", left: "25%" }}
             image="images/javascript.svg" containerRef={grid2Container}/>

             <Card 
            style={{ rotate: "30deg", top: "10%", left: "80%" }}
             image="images/java.svg" containerRef={grid2Container}/>

             <Card 
            style={{ rotate: "30deg", top: "10%", left: "10%" }}
             image="images/dotnet-pink.png" containerRef={grid2Container}/>



            </div>  
            
        </div> 

        {/* Grid 3 */}
        <div className='grid-black-color grid-3'>
            <div className='z-10 w-[50%]'>
                <p className='headtext'>Time Zone</p>
                <p className='subtext'>Currently accepting bribes in the form of salaries — remote or on-site, your call. 
                    Ready to ship clean code, break things (only in dev), 
                    and actually meet deadlines.
                </p>
            </div>
            <figure className='absolute left-[40%] top-[1%]'>
            <Globe />
            </figure>


        </div>

        {/* Grid 4 */}
        <div className='grid-special-color grid-4'>
            <div className='flex flex-col item-center
            justify-center gap-4 size-full'>
                <p className='headtext text-center'>Let's Connect! I’m open to discussions, collaborations, and 
                    opportunities where I can add value and grow together

                </p>
                <CopyEmailButton />
            </div>
        </div>

        {/* Grid 5 */}
        <div className='grid-default-color grid-5'>
            <div className='z-10 w-[50%]'>
                <p className='headtext'>Tech Stack</p>
                <p className='subtext'>Skilled in React, JavaScript, and Tailwind CSS for building modern,
                     responsive web apps. Experienced with Java/C++ for problem-solving and backend logic, and 
                     proficient in Git/GitHub for version control and collaboration.
                </p>
             <div className='absolute inset-x-0 pointer-events-none
             -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo'/>
            </div>
            <div className='absolute inset-y-0 md:inset-y-9 w-full 
            h-full start-[50%] md:scale-125'>
                <Frameworks />
            </div>
        </div>
        </div>
    </section>
  )
}

export default About