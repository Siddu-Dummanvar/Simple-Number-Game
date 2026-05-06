let count =0;

function displayCount()
{
    document.getElementById("count").innerHTML = count;
}
function increment()
{
    count ++;
    displayCount();
}

function decrement()
{
    count --;
    displayCount();
}

function saveCount()
{
    localStorage.setItem("count", count);
}

function reset()
{
    count =0;
    displayCount();
}

function loadCount()
{
    let saved= localStorage.getItem("count");
    if(saved !== null)
    {
        count = Number(saved);
    }

    displayCount();
}