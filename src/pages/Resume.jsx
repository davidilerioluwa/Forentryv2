import ReactPrint from 'react-to-print'
import { useRef, useState, useEffect } from 'react';
import Barcode from 'react-barcode';

function PdfTemplate(props) {
    const ref = useRef();
    const [openAirPopup, setAirPopup] = useState(false);

    // const [Products, setProducts] = useState([]);

    const [Item, setItem] = useState('');
    const [Amount, setAmount] = useState(0);

    const [Discount, setDiscount] = useState(props.discount);

    // const [productName, setProductName] = useState('');
    // const [productAmout, setProductAmount] = useState(0);

    const [Total, setTotal ] = useState(0);

    const [List, setList] = useState([]);

    const addData = () => {
        List.push({
            product: Item,
            amount: Amount,
        })
        console.log(List);
        setItem('')
        setAmount('')
        setAirPopup(false);
    }

    let sum = 0;
    List.forEach(amount => {
        sum += parseInt(amount.amount)
    })
    // setTotal(sum)
    console.log(`Sum is = ${sum}`);

    return (
        <div className=' flex flex-col items-center justify-center bg-lgray py-12  overflow-x-auto'>
            <div  className='bg-white px-8 pt-4 pb-12 m-2 w-[800px] m-auto overflow-x-hidden'>
                <div className='flex justify-between pb-2 border-b border-dblue text-dblue' >
                    <h1>View Resume</h1>
                    <div className='flex gap-2 '>
                        <button className='text-sm bg-white drop-shadow-md rounded-md p-1'>View Profile</button>
                        <button className='text-sm bg-white drop-shadow-md rounded-md p-1'>Save Resume</button>
                        <ReactPrint trigger={() => <button className='text-sm bg-white drop-shadow-md rounded-md p-1'>Download</button>} content={() => ref.current} documentTitle={`Resume`} />
                    </div>
                </div>
                {/* the main pdf */}
                <div className='mt-12 p-4 h-full' ref={ref}>
                    {/* name section */}
                    <div className='flex gap-4 w-full'>
                        <div className='bg-dblue text-white w-24 h-20 text-4xl rounded-full flex justify-center items-center'><span>KE</span></div>
                        <div className='flex flex-col w-full'>
                            <div className='flex w-full justify-between gap-4'>
                                <p className='font-bold text-4xl h-fit'>Adekunle Salako</p>
                                <div className='flex flex-col'>
                                    <span className='border-b border-dblue mb-2'>
                                        <div className='h-2 w-12 bg-dblue'>.</div>
                                    </span>
                                    <span className='text-xs font-bold'>ADDRESS</span>
                                    <span className='text-xs'>123 Anywhere st., Any city</span>
                                </div>
                            </div>
                            <span className=''>UI/UX Designer</span>
                        </div>
                    </div>
                    <div className='border-b-2 flex justify-between items-end mt-4 text-sm'>
                        <div className='bg-dblue h-2 w-8'></div>
                        <div><span className='font-bold'>PHONE:</span> 133-456-789</div>
                        <div><span className='font-bold'>EMAIL:</span> hello@reallygreatsite.com</div>
                    </div>
                    <div className='flex gap-2 justify-between'>
                        <div className=' w-8 flex flex-col gap-4 py-2' style={{width:"48%"}}>
                              {/* about  */}
                                <div className='flex flex-col gap-2'>
                                    <h1 className='font-bold'>ABOUT</h1>
                                    <div className='text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet alias quod iste voluptas! Enim corporis voluptatem sint, modi velit excepturi!</div>
                                </div>
                                {/* Experience */}
                                <div className='flex flex-col gap-4'>
                                    <h1 className='font-bold'>EXPERIENCE</h1>
                                    <div className='flex flex-col gap-2'>
                                        <div >
                                            <p className='font-bold text-sm'>Rimberio Co.</p>
                                            <span className='text-sm'>Sept 2018 - Oct 2022</span>
                                        </div>
                                        <div className='text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam in odit, laborum et distinctio nulla eveniet facere enim consectetur! Ab.</div>
                                    </div>
                                    <div className='flex flex-col gap-2'>
                                        <div >
                                            <p className='font-bold text-sm'>Fradel & Spice</p>
                                            <span className='text-sm'>Sept 2013 - Oct 2015</span>
                                        </div>
                                        <div className='text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam in odit, laborum et distinctio nulla eveniet facere enim consectetur! Ab.</div>
                                    </div>
                                </div>
                                {/* Awards and certification */}
                                <div className='flex flex-col gap-4'>
                                    <h1 className='font-bold'>AWARDS / CERTIFICATION</h1>
                                    <div>
                                        <h1 className='text-sm font-bold'>Employee Of The Year (Google)</h1>
                                        <div className='text-sm'>This award is given to the most outstanding employee at google</div>
                                    </div>
                                </div>
                        </div>
                           
                        <div className='bg-black w-0.5'></div>
                        <div className=' w-8 flex flex-col gap-4 py-2' style={{width:"48%"}}>
                            {/* education */}
                            <div className='flex flex-col gap-4'>
                                <h1 className='font-bold'>EDUCATION</h1>
                                <div className='text-sm'>
                                    <p className='font-bold'>College/University</p>
                                    <p>BSC in Computer Science</p>
                                    <p>Massachusets Institue of TEchnology</p>
                                    <p>2015-2019</p>
                                </div>
                            </div>
                            {/* Non-technical skills */}
                            <div className='flex flex-col gap-4'>
                                <h1 className='font-bold'>NON-TECHNICAL SKILLS</h1>
                                <ul className='flex flex-col pl-6 text-sm' style={{listStyleType:"disc"}}>
                                    <li>Time Management</li>
                                    <li>Communication</li>
                                    <li>Problem Solving</li>
                                    <li>Open Mindedness</li>
                                    <li>Innovativeness</li>
                                </ul>
                            </div>
                            {/* Technical skills */}
                            <div className='flex flex-col gap-4'>
                                <h1 className='font-bold'>TECHNICAL SKILLS</h1>
                                <ul className='flex flex-col pl-6 text-sm' style={{listStyleType:"disc"}}>
                                    <li>REACT JS</li>
                                    <li>C++</li>
                                    <li>NUMPY</li>
                                    <li>SOLIDITY</li>
                                    <li>C#</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    );
}

export default PdfTemplate;
