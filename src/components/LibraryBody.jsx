import React from 'react'

const books = [
    {
        id : 1,
        name : "Living along the darkness (Chapter 1)",
        author : "Bitan Chakraborty",
        imageUrl: "./api-assets/6332176997710237790.jpg",
        UploadedOn: "7/05/2026",
        Type: "Fiction",
        Genre: "Psychological horror thriller",
        bookLink: "https://drive.google.com/file/d/1u7beK-ox6Z44fbq_klgmcpTqqXzQDI1D/view?usp=drivesdk"
    },
    {
        id : 2,
        name : 'Living along the darkness (Chapter 2)',
        author : "Bitan Chakraborty",
        imageUrl: "./api-assets/6332176997710237785.jpg",
        UploadedOn: "7/05/2026",
        Type: "Fiction",
        Genre: "Psychological horror thriller",
        bookLink: "https://drive.google.com/file/d/13B0VaDZVYF1KbA6vjbHq_Ee6gmPeFDxA/view?usp=drivesdk"
    },
]

const listItems = books.map(book =>
    <a href={book.bookLink} key={book.id} className='relative w-full h-[150px] lg:w-[600px] flex border border-1 border-[#80808054] shadow-xl rounded-[20px] overflow-hidden'>
        <div className='h-[100%] aspect-[10/16] overflow-hidden shrink-0'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtWV0jlzs7uQXCZK2zwJ82lKpxISaQEUTwBg&s" className='h-[100%] opacity-[0.9]' alt="" />
        </div>
        <div className='shrink-0 flex flex-col gap-[20px] p-[10px] overflow-hidden items-start lg:items-center'>
            <p className='text-[15px] font-extrabold'>{book.name.toUpperCase()}</p>
            <p className=' font-serif text-[14px] tracking-[0.5px]'>{book.author.toUpperCase()}</p>
            <p className='border border-2 border-[purple] text-[purple] rounded-[20px] text-center text-[15px] px-[5px] '>{book.Genre}</p>
            {/* <p>{book.description}</p> */}
        </div>
        <p className='absolute top-[10px] left-[10px] p-[5px] tracking-[2px] text-[purple] text-[10px] rounded-[5px] bg-[#ffffff96] w-fit'>{book.Type.toUpperCase()}</p>
        {/* <a href={book.bookLink} className='absolute left-[5%] bottom-[20px] px-[20px] py-[5px] backdrop-blur-2xl border border-2 border-[white] rounded-[20px] text-[white] '>Read Now</a> */}
    </a>
);

function LibraryBody() {
    return (
        <div className=''>
            <div className='flex flex-wrap gap-[40px] p-[30px]'>
                {/* Cards */}
                {listItems}
            </div>

        </div>
    )
}

export default LibraryBody