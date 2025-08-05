

export const FormatDate = (date) => {
    //Ensure date is a valid date object

    const _date = new Date(date);

    //check id date is valid

    if(isNaN(_date))
    {
        console.error("Invalid date");
        return 'Invalid Date'
    }

    // Format the date using Intl.DateTimeFormat

    const formattedDate = new Intl.DateTimeFormat('en-US',{
        year : "numeric",
        month : "long",
        day: "numeric",
    }).format(_date)

    return formattedDate;
};



