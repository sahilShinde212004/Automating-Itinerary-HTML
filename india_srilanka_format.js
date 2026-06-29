// india_srilanka_format.js

function generateIndiaSriLankaHTML(processedItinerary) {
    
    // IMAGE PATH   
    const imagePath = "http://www.travelpack.com/public/imagedb/rich/"; 
    
    let finalHTML = ``;

    processedItinerary.forEach((item, index) => {
        // Formats the day numbers with leading zeros
        let dayString = "";
        if (item.isRange && item.startDay !== item.endDay) {
            let sd = item.startDay < 10 ? `0${item.startDay}` : `${item.startDay}`;
            let ed = item.endDay < 10 ? `0${item.endDay}` : `${item.endDay}`;
            dayString = `&DAY${sd} - &DAY${ed}`;
        } else {
            let sd = item.startDay < 10 ? `0${item.startDay}` : `${item.startDay}`;
            dayString = `&DAY${sd}`;
        }
        
        // Checks if this is the very last block
        let isLastDay = (index === processedItinerary.length - 1);
        
        // Keeps the layout perfectly alternating (Left/Right) regardless of skipped day numbers
        let visualOddEven = (index + 1) % 2 !== 0; 

        finalHTML += `<tr>\n`;

        if (isLastDay) {
            finalHTML += `\t<td class="rich-full-width">\n`;
            finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
            finalHTML += `${item.description}<br>\n\n`;
            finalHTML += `\t</td>\n`;
        } else if (visualOddEven) {
            finalHTML += `\t<td class="rich-image-left">\n`;
            finalHTML += `\t\t<img class="rich-image" src="${imagePath}">\n`;
            finalHTML += `\t</td>\n`;
            finalHTML += `\t<td class="rich-text-right">\n`;
            finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
            finalHTML += `${item.description}<br>\n\n`;
            finalHTML += `\t</td>\n`;
        } else {
            finalHTML += `\t<td class="rich-text-left">\n`;
            finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
            finalHTML += `${item.description}<br>\n\n`;
            finalHTML += `\t</td>\n`;
            finalHTML += `\t<td class="rich-image-right">\n`;
            finalHTML += `\t\t<img class="rich-image" style="float: right" src="${imagePath}">\n`;
            finalHTML += `\t</td>\n`;
        }

        finalHTML += `</tr>\n\n`;
    });

    return finalHTML;
}