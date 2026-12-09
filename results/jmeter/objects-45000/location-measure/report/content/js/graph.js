/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 27.0, "minX": 0.0, "maxY": 927.0, "series": [{"data": [[0.0, 27.0], [0.1, 44.0], [0.2, 49.0], [0.3, 53.0], [0.4, 58.0], [0.5, 63.0], [0.6, 67.0], [0.7, 72.0], [0.8, 75.0], [0.9, 79.0], [1.0, 83.0], [1.1, 88.0], [1.2, 91.0], [1.3, 95.0], [1.4, 97.0], [1.5, 102.0], [1.6, 107.0], [1.7, 111.0], [1.8, 115.0], [1.9, 119.0], [2.0, 123.0], [2.1, 127.0], [2.2, 131.0], [2.3, 134.0], [2.4, 138.0], [2.5, 143.0], [2.6, 148.0], [2.7, 151.0], [2.8, 158.0], [2.9, 165.0], [3.0, 168.0], [3.1, 170.0], [3.2, 171.0], [3.3, 173.0], [3.4, 175.0], [3.5, 177.0], [3.6, 177.0], [3.7, 179.0], [3.8, 180.0], [3.9, 181.0], [4.0, 182.0], [4.1, 183.0], [4.2, 184.0], [4.3, 185.0], [4.4, 185.0], [4.5, 186.0], [4.6, 186.0], [4.7, 187.0], [4.8, 188.0], [4.9, 188.0], [5.0, 189.0], [5.1, 189.0], [5.2, 190.0], [5.3, 190.0], [5.4, 190.0], [5.5, 191.0], [5.6, 192.0], [5.7, 192.0], [5.8, 193.0], [5.9, 193.0], [6.0, 194.0], [6.1, 194.0], [6.2, 194.0], [6.3, 195.0], [6.4, 195.0], [6.5, 196.0], [6.6, 197.0], [6.7, 197.0], [6.8, 197.0], [6.9, 198.0], [7.0, 198.0], [7.1, 198.0], [7.2, 199.0], [7.3, 199.0], [7.4, 199.0], [7.5, 200.0], [7.6, 200.0], [7.7, 201.0], [7.8, 201.0], [7.9, 202.0], [8.0, 202.0], [8.1, 202.0], [8.2, 203.0], [8.3, 203.0], [8.4, 203.0], [8.5, 204.0], [8.6, 204.0], [8.7, 204.0], [8.8, 205.0], [8.9, 205.0], [9.0, 206.0], [9.1, 206.0], [9.2, 206.0], [9.3, 207.0], [9.4, 207.0], [9.5, 207.0], [9.6, 208.0], [9.7, 208.0], [9.8, 208.0], [9.9, 208.0], [10.0, 209.0], [10.1, 209.0], [10.2, 210.0], [10.3, 210.0], [10.4, 210.0], [10.5, 210.0], [10.6, 211.0], [10.7, 211.0], [10.8, 211.0], [10.9, 212.0], [11.0, 212.0], [11.1, 213.0], [11.2, 213.0], [11.3, 213.0], [11.4, 214.0], [11.5, 214.0], [11.6, 214.0], [11.7, 214.0], [11.8, 215.0], [11.9, 215.0], [12.0, 215.0], [12.1, 215.0], [12.2, 216.0], [12.3, 216.0], [12.4, 216.0], [12.5, 217.0], [12.6, 217.0], [12.7, 217.0], [12.8, 217.0], [12.9, 218.0], [13.0, 218.0], [13.1, 218.0], [13.2, 219.0], [13.3, 219.0], [13.4, 219.0], [13.5, 219.0], [13.6, 220.0], [13.7, 220.0], [13.8, 220.0], [13.9, 221.0], [14.0, 221.0], [14.1, 222.0], [14.2, 222.0], [14.3, 222.0], [14.4, 222.0], [14.5, 223.0], [14.6, 223.0], [14.7, 223.0], [14.8, 223.0], [14.9, 224.0], [15.0, 224.0], [15.1, 225.0], [15.2, 225.0], [15.3, 225.0], [15.4, 225.0], [15.5, 225.0], [15.6, 226.0], [15.7, 226.0], [15.8, 226.0], [15.9, 226.0], [16.0, 227.0], [16.1, 227.0], [16.2, 227.0], [16.3, 227.0], [16.4, 227.0], [16.5, 228.0], [16.6, 228.0], [16.7, 228.0], [16.8, 228.0], [16.9, 229.0], [17.0, 229.0], [17.1, 229.0], [17.2, 229.0], [17.3, 229.0], [17.4, 230.0], [17.5, 230.0], [17.6, 230.0], [17.7, 230.0], [17.8, 231.0], [17.9, 231.0], [18.0, 231.0], [18.1, 231.0], [18.2, 232.0], [18.3, 232.0], [18.4, 232.0], [18.5, 232.0], [18.6, 233.0], [18.7, 233.0], [18.8, 233.0], [18.9, 234.0], [19.0, 234.0], [19.1, 234.0], [19.2, 234.0], [19.3, 235.0], [19.4, 235.0], [19.5, 235.0], [19.6, 235.0], [19.7, 235.0], [19.8, 236.0], [19.9, 236.0], [20.0, 236.0], [20.1, 236.0], [20.2, 237.0], [20.3, 237.0], [20.4, 237.0], [20.5, 237.0], [20.6, 238.0], [20.7, 238.0], [20.8, 238.0], [20.9, 238.0], [21.0, 238.0], [21.1, 239.0], [21.2, 239.0], [21.3, 239.0], [21.4, 239.0], [21.5, 239.0], [21.6, 239.0], [21.7, 240.0], [21.8, 240.0], [21.9, 240.0], [22.0, 240.0], [22.1, 240.0], [22.2, 241.0], [22.3, 241.0], [22.4, 241.0], [22.5, 241.0], [22.6, 242.0], [22.7, 242.0], [22.8, 242.0], [22.9, 242.0], [23.0, 242.0], [23.1, 243.0], [23.2, 243.0], [23.3, 243.0], [23.4, 243.0], [23.5, 243.0], [23.6, 243.0], [23.7, 244.0], [23.8, 244.0], [23.9, 244.0], [24.0, 244.0], [24.1, 244.0], [24.2, 245.0], [24.3, 245.0], [24.4, 245.0], [24.5, 245.0], [24.6, 245.0], [24.7, 246.0], [24.8, 246.0], [24.9, 246.0], [25.0, 246.0], [25.1, 246.0], [25.2, 247.0], [25.3, 247.0], [25.4, 247.0], [25.5, 247.0], [25.6, 247.0], [25.7, 248.0], [25.8, 248.0], [25.9, 248.0], [26.0, 248.0], [26.1, 248.0], [26.2, 249.0], [26.3, 249.0], [26.4, 249.0], [26.5, 249.0], [26.6, 250.0], [26.7, 250.0], [26.8, 250.0], [26.9, 250.0], [27.0, 250.0], [27.1, 251.0], [27.2, 251.0], [27.3, 251.0], [27.4, 251.0], [27.5, 251.0], [27.6, 252.0], [27.7, 252.0], [27.8, 252.0], [27.9, 252.0], [28.0, 252.0], [28.1, 253.0], [28.2, 253.0], [28.3, 253.0], [28.4, 253.0], [28.5, 254.0], [28.6, 254.0], [28.7, 254.0], [28.8, 254.0], [28.9, 254.0], [29.0, 255.0], [29.1, 255.0], [29.2, 255.0], [29.3, 255.0], [29.4, 255.0], [29.5, 256.0], [29.6, 256.0], [29.7, 256.0], [29.8, 256.0], [29.9, 257.0], [30.0, 257.0], [30.1, 257.0], [30.2, 257.0], [30.3, 257.0], [30.4, 258.0], [30.5, 258.0], [30.6, 258.0], [30.7, 258.0], [30.8, 258.0], [30.9, 258.0], [31.0, 259.0], [31.1, 259.0], [31.2, 259.0], [31.3, 259.0], [31.4, 259.0], [31.5, 260.0], [31.6, 260.0], [31.7, 260.0], [31.8, 260.0], [31.9, 260.0], [32.0, 261.0], [32.1, 261.0], [32.2, 261.0], [32.3, 261.0], [32.4, 261.0], [32.5, 262.0], [32.6, 262.0], [32.7, 262.0], [32.8, 262.0], [32.9, 262.0], [33.0, 263.0], [33.1, 263.0], [33.2, 263.0], [33.3, 263.0], [33.4, 263.0], [33.5, 263.0], [33.6, 264.0], [33.7, 264.0], [33.8, 264.0], [33.9, 264.0], [34.0, 264.0], [34.1, 265.0], [34.2, 265.0], [34.3, 265.0], [34.4, 265.0], [34.5, 266.0], [34.6, 266.0], [34.7, 266.0], [34.8, 266.0], [34.9, 267.0], [35.0, 267.0], [35.1, 267.0], [35.2, 267.0], [35.3, 267.0], [35.4, 267.0], [35.5, 268.0], [35.6, 268.0], [35.7, 268.0], [35.8, 268.0], [35.9, 269.0], [36.0, 269.0], [36.1, 269.0], [36.2, 269.0], [36.3, 270.0], [36.4, 270.0], [36.5, 270.0], [36.6, 270.0], [36.7, 271.0], [36.8, 271.0], [36.9, 271.0], [37.0, 271.0], [37.1, 272.0], [37.2, 272.0], [37.3, 272.0], [37.4, 272.0], [37.5, 273.0], [37.6, 273.0], [37.7, 273.0], [37.8, 273.0], [37.9, 274.0], [38.0, 274.0], [38.1, 274.0], [38.2, 275.0], [38.3, 275.0], [38.4, 275.0], [38.5, 276.0], [38.6, 276.0], [38.7, 276.0], [38.8, 277.0], [38.9, 277.0], [39.0, 277.0], [39.1, 278.0], [39.2, 278.0], [39.3, 278.0], [39.4, 278.0], [39.5, 279.0], [39.6, 279.0], [39.7, 279.0], [39.8, 279.0], [39.9, 280.0], [40.0, 280.0], [40.1, 280.0], [40.2, 281.0], [40.3, 281.0], [40.4, 281.0], [40.5, 281.0], [40.6, 282.0], [40.7, 282.0], [40.8, 282.0], [40.9, 282.0], [41.0, 283.0], [41.1, 283.0], [41.2, 283.0], [41.3, 283.0], [41.4, 284.0], [41.5, 284.0], [41.6, 284.0], [41.7, 284.0], [41.8, 285.0], [41.9, 285.0], [42.0, 285.0], [42.1, 285.0], [42.2, 286.0], [42.3, 286.0], [42.4, 286.0], [42.5, 286.0], [42.6, 287.0], [42.7, 287.0], [42.8, 287.0], [42.9, 288.0], [43.0, 288.0], [43.1, 288.0], [43.2, 288.0], [43.3, 289.0], [43.4, 289.0], [43.5, 290.0], [43.6, 290.0], [43.7, 290.0], [43.8, 290.0], [43.9, 291.0], [44.0, 291.0], [44.1, 291.0], [44.2, 292.0], [44.3, 292.0], [44.4, 292.0], [44.5, 292.0], [44.6, 293.0], [44.7, 293.0], [44.8, 293.0], [44.9, 294.0], [45.0, 294.0], [45.1, 295.0], [45.2, 295.0], [45.3, 296.0], [45.4, 296.0], [45.5, 296.0], [45.6, 297.0], [45.7, 297.0], [45.8, 297.0], [45.9, 298.0], [46.0, 298.0], [46.1, 298.0], [46.2, 299.0], [46.3, 299.0], [46.4, 299.0], [46.5, 300.0], [46.6, 300.0], [46.7, 300.0], [46.8, 301.0], [46.9, 301.0], [47.0, 302.0], [47.1, 302.0], [47.2, 302.0], [47.3, 302.0], [47.4, 303.0], [47.5, 303.0], [47.6, 304.0], [47.7, 304.0], [47.8, 304.0], [47.9, 305.0], [48.0, 305.0], [48.1, 306.0], [48.2, 306.0], [48.3, 307.0], [48.4, 307.0], [48.5, 307.0], [48.6, 308.0], [48.7, 308.0], [48.8, 309.0], [48.9, 309.0], [49.0, 310.0], [49.1, 310.0], [49.2, 310.0], [49.3, 311.0], [49.4, 311.0], [49.5, 311.0], [49.6, 312.0], [49.7, 312.0], [49.8, 313.0], [49.9, 313.0], [50.0, 314.0], [50.1, 314.0], [50.2, 315.0], [50.3, 315.0], [50.4, 315.0], [50.5, 315.0], [50.6, 316.0], [50.7, 316.0], [50.8, 317.0], [50.9, 317.0], [51.0, 318.0], [51.1, 318.0], [51.2, 319.0], [51.3, 320.0], [51.4, 320.0], [51.5, 321.0], [51.6, 321.0], [51.7, 322.0], [51.8, 322.0], [51.9, 322.0], [52.0, 322.0], [52.1, 323.0], [52.2, 323.0], [52.3, 324.0], [52.4, 324.0], [52.5, 325.0], [52.6, 326.0], [52.7, 326.0], [52.8, 327.0], [52.9, 327.0], [53.0, 328.0], [53.1, 328.0], [53.2, 329.0], [53.3, 329.0], [53.4, 330.0], [53.5, 330.0], [53.6, 330.0], [53.7, 331.0], [53.8, 331.0], [53.9, 332.0], [54.0, 333.0], [54.1, 333.0], [54.2, 334.0], [54.3, 334.0], [54.4, 335.0], [54.5, 335.0], [54.6, 335.0], [54.7, 336.0], [54.8, 336.0], [54.9, 337.0], [55.0, 337.0], [55.1, 338.0], [55.2, 338.0], [55.3, 339.0], [55.4, 339.0], [55.5, 339.0], [55.6, 340.0], [55.7, 340.0], [55.8, 341.0], [55.9, 342.0], [56.0, 342.0], [56.1, 343.0], [56.2, 343.0], [56.3, 344.0], [56.4, 344.0], [56.5, 344.0], [56.6, 345.0], [56.7, 345.0], [56.8, 345.0], [56.9, 346.0], [57.0, 346.0], [57.1, 347.0], [57.2, 347.0], [57.3, 348.0], [57.4, 349.0], [57.5, 349.0], [57.6, 350.0], [57.7, 350.0], [57.8, 351.0], [57.9, 352.0], [58.0, 352.0], [58.1, 353.0], [58.2, 353.0], [58.3, 354.0], [58.4, 354.0], [58.5, 354.0], [58.6, 355.0], [58.7, 356.0], [58.8, 357.0], [58.9, 357.0], [59.0, 358.0], [59.1, 358.0], [59.2, 359.0], [59.3, 359.0], [59.4, 360.0], [59.5, 360.0], [59.6, 361.0], [59.7, 361.0], [59.8, 362.0], [59.9, 363.0], [60.0, 363.0], [60.1, 364.0], [60.2, 364.0], [60.3, 365.0], [60.4, 365.0], [60.5, 366.0], [60.6, 367.0], [60.7, 367.0], [60.8, 368.0], [60.9, 369.0], [61.0, 369.0], [61.1, 370.0], [61.2, 370.0], [61.3, 371.0], [61.4, 371.0], [61.5, 372.0], [61.6, 372.0], [61.7, 373.0], [61.8, 373.0], [61.9, 374.0], [62.0, 374.0], [62.1, 375.0], [62.2, 375.0], [62.3, 376.0], [62.4, 377.0], [62.5, 377.0], [62.6, 378.0], [62.7, 379.0], [62.8, 380.0], [62.9, 380.0], [63.0, 381.0], [63.1, 381.0], [63.2, 382.0], [63.3, 383.0], [63.4, 383.0], [63.5, 384.0], [63.6, 385.0], [63.7, 385.0], [63.8, 386.0], [63.9, 386.0], [64.0, 387.0], [64.1, 387.0], [64.2, 388.0], [64.3, 389.0], [64.4, 389.0], [64.5, 390.0], [64.6, 390.0], [64.7, 391.0], [64.8, 392.0], [64.9, 393.0], [65.0, 393.0], [65.1, 394.0], [65.2, 394.0], [65.3, 395.0], [65.4, 396.0], [65.5, 397.0], [65.6, 397.0], [65.7, 398.0], [65.8, 399.0], [65.9, 399.0], [66.0, 400.0], [66.1, 400.0], [66.2, 401.0], [66.3, 402.0], [66.4, 402.0], [66.5, 403.0], [66.6, 404.0], [66.7, 404.0], [66.8, 405.0], [66.9, 405.0], [67.0, 406.0], [67.1, 406.0], [67.2, 407.0], [67.3, 407.0], [67.4, 408.0], [67.5, 409.0], [67.6, 409.0], [67.7, 409.0], [67.8, 410.0], [67.9, 410.0], [68.0, 411.0], [68.1, 411.0], [68.2, 412.0], [68.3, 412.0], [68.4, 412.0], [68.5, 413.0], [68.6, 414.0], [68.7, 414.0], [68.8, 415.0], [68.9, 416.0], [69.0, 416.0], [69.1, 417.0], [69.2, 417.0], [69.3, 418.0], [69.4, 418.0], [69.5, 419.0], [69.6, 420.0], [69.7, 420.0], [69.8, 421.0], [69.9, 421.0], [70.0, 422.0], [70.1, 423.0], [70.2, 423.0], [70.3, 424.0], [70.4, 425.0], [70.5, 425.0], [70.6, 426.0], [70.7, 426.0], [70.8, 427.0], [70.9, 428.0], [71.0, 428.0], [71.1, 429.0], [71.2, 430.0], [71.3, 430.0], [71.4, 431.0], [71.5, 431.0], [71.6, 431.0], [71.7, 432.0], [71.8, 433.0], [71.9, 433.0], [72.0, 434.0], [72.1, 434.0], [72.2, 434.0], [72.3, 435.0], [72.4, 436.0], [72.5, 436.0], [72.6, 437.0], [72.7, 437.0], [72.8, 438.0], [72.9, 438.0], [73.0, 439.0], [73.1, 439.0], [73.2, 440.0], [73.3, 440.0], [73.4, 441.0], [73.5, 441.0], [73.6, 443.0], [73.7, 443.0], [73.8, 444.0], [73.9, 444.0], [74.0, 445.0], [74.1, 446.0], [74.2, 446.0], [74.3, 447.0], [74.4, 448.0], [74.5, 448.0], [74.6, 449.0], [74.7, 449.0], [74.8, 450.0], [74.9, 450.0], [75.0, 451.0], [75.1, 452.0], [75.2, 453.0], [75.3, 454.0], [75.4, 454.0], [75.5, 455.0], [75.6, 455.0], [75.7, 456.0], [75.8, 456.0], [75.9, 457.0], [76.0, 457.0], [76.1, 458.0], [76.2, 459.0], [76.3, 459.0], [76.4, 460.0], [76.5, 461.0], [76.6, 461.0], [76.7, 462.0], [76.8, 463.0], [76.9, 464.0], [77.0, 464.0], [77.1, 465.0], [77.2, 466.0], [77.3, 466.0], [77.4, 467.0], [77.5, 468.0], [77.6, 469.0], [77.7, 469.0], [77.8, 470.0], [77.9, 471.0], [78.0, 472.0], [78.1, 473.0], [78.2, 473.0], [78.3, 474.0], [78.4, 475.0], [78.5, 476.0], [78.6, 476.0], [78.7, 477.0], [78.8, 477.0], [78.9, 478.0], [79.0, 479.0], [79.1, 480.0], [79.2, 480.0], [79.3, 481.0], [79.4, 481.0], [79.5, 482.0], [79.6, 483.0], [79.7, 483.0], [79.8, 484.0], [79.9, 485.0], [80.0, 485.0], [80.1, 486.0], [80.2, 487.0], [80.3, 487.0], [80.4, 488.0], [80.5, 489.0], [80.6, 490.0], [80.7, 491.0], [80.8, 492.0], [80.9, 493.0], [81.0, 493.0], [81.1, 494.0], [81.2, 494.0], [81.3, 495.0], [81.4, 496.0], [81.5, 497.0], [81.6, 497.0], [81.7, 498.0], [81.8, 499.0], [81.9, 499.0], [82.0, 499.0], [82.1, 500.0], [82.2, 501.0], [82.3, 501.0], [82.4, 502.0], [82.5, 502.0], [82.6, 503.0], [82.7, 503.0], [82.8, 504.0], [82.9, 505.0], [83.0, 505.0], [83.1, 506.0], [83.2, 506.0], [83.3, 507.0], [83.4, 508.0], [83.5, 508.0], [83.6, 509.0], [83.7, 510.0], [83.8, 510.0], [83.9, 511.0], [84.0, 513.0], [84.1, 514.0], [84.2, 514.0], [84.3, 515.0], [84.4, 516.0], [84.5, 516.0], [84.6, 517.0], [84.7, 518.0], [84.8, 519.0], [84.9, 520.0], [85.0, 521.0], [85.1, 522.0], [85.2, 522.0], [85.3, 523.0], [85.4, 524.0], [85.5, 524.0], [85.6, 525.0], [85.7, 526.0], [85.8, 526.0], [85.9, 527.0], [86.0, 527.0], [86.1, 528.0], [86.2, 528.0], [86.3, 529.0], [86.4, 530.0], [86.5, 531.0], [86.6, 532.0], [86.7, 532.0], [86.8, 533.0], [86.9, 534.0], [87.0, 534.0], [87.1, 535.0], [87.2, 536.0], [87.3, 536.0], [87.4, 537.0], [87.5, 538.0], [87.6, 538.0], [87.7, 539.0], [87.8, 539.0], [87.9, 540.0], [88.0, 541.0], [88.1, 542.0], [88.2, 542.0], [88.3, 543.0], [88.4, 544.0], [88.5, 545.0], [88.6, 545.0], [88.7, 547.0], [88.8, 548.0], [88.9, 548.0], [89.0, 549.0], [89.1, 550.0], [89.2, 550.0], [89.3, 551.0], [89.4, 552.0], [89.5, 553.0], [89.6, 554.0], [89.7, 554.0], [89.8, 556.0], [89.9, 557.0], [90.0, 557.0], [90.1, 558.0], [90.2, 558.0], [90.3, 560.0], [90.4, 561.0], [90.5, 562.0], [90.6, 562.0], [90.7, 564.0], [90.8, 564.0], [90.9, 565.0], [91.0, 566.0], [91.1, 566.0], [91.2, 567.0], [91.3, 567.0], [91.4, 568.0], [91.5, 568.0], [91.6, 569.0], [91.7, 570.0], [91.8, 571.0], [91.9, 571.0], [92.0, 572.0], [92.1, 573.0], [92.2, 574.0], [92.3, 574.0], [92.4, 575.0], [92.5, 576.0], [92.6, 577.0], [92.7, 578.0], [92.8, 578.0], [92.9, 579.0], [93.0, 580.0], [93.1, 581.0], [93.2, 583.0], [93.3, 584.0], [93.4, 585.0], [93.5, 586.0], [93.6, 587.0], [93.7, 588.0], [93.8, 590.0], [93.9, 591.0], [94.0, 591.0], [94.1, 592.0], [94.2, 593.0], [94.3, 594.0], [94.4, 595.0], [94.5, 597.0], [94.6, 598.0], [94.7, 598.0], [94.8, 601.0], [94.9, 602.0], [95.0, 603.0], [95.1, 605.0], [95.2, 607.0], [95.3, 608.0], [95.4, 610.0], [95.5, 612.0], [95.6, 614.0], [95.7, 615.0], [95.8, 616.0], [95.9, 618.0], [96.0, 619.0], [96.1, 620.0], [96.2, 622.0], [96.3, 623.0], [96.4, 625.0], [96.5, 627.0], [96.6, 628.0], [96.7, 630.0], [96.8, 632.0], [96.9, 634.0], [97.0, 636.0], [97.1, 639.0], [97.2, 643.0], [97.3, 645.0], [97.4, 647.0], [97.5, 649.0], [97.6, 651.0], [97.7, 654.0], [97.8, 657.0], [97.9, 660.0], [98.0, 664.0], [98.1, 666.0], [98.2, 668.0], [98.3, 670.0], [98.4, 675.0], [98.5, 678.0], [98.6, 682.0], [98.7, 692.0], [98.8, 703.0], [98.9, 706.0], [99.0, 709.0], [99.1, 715.0], [99.2, 724.0], [99.3, 732.0], [99.4, 750.0], [99.5, 775.0], [99.6, 801.0], [99.7, 819.0], [99.8, 839.0], [99.9, 858.0], [100.0, 927.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6357.0, "series": [{"data": [[0.0, 236.0], [600.0, 654.0], [300.0, 3183.0], [700.0, 133.0], [400.0, 2615.0], [100.0, 972.0], [200.0, 6357.0], [800.0, 66.0], [900.0, 1.0], [500.0, 2078.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2901.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13394.0, "series": [{"data": [[0.0, 13394.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2901.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 35.93372093023252, "minX": 1.79684544E12, "maxY": 50.0, "series": [{"data": [[1.79684556E12, 49.82811164910282], [1.7968455E12, 50.0], [1.79684544E12, 35.93372093023252]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684556E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 65.93548387096774, "minX": 5.0, "maxY": 570.4, "series": [{"data": [[32.0, 195.0555555555556], [33.0, 179.26315789473685], [34.0, 185.21052631578948], [35.0, 214.52173913043478], [36.0, 312.42105263157896], [37.0, 305.93939393939394], [38.0, 206.70731707317069], [39.0, 186.34146341463412], [40.0, 207.7037037037037], [41.0, 267.78378378378386], [42.0, 263.40000000000003], [43.0, 405.50000000000006], [44.0, 314.9117647058824], [45.0, 250.51724137931035], [46.0, 284.8787878787878], [47.0, 287.37499999999994], [48.0, 232.43749999999997], [49.0, 313.0], [50.0, 365.3246399893802], [5.0, 225.4], [6.0, 246.0], [8.0, 570.4], [9.0, 417.14285714285717], [10.0, 65.93548387096774], [11.0, 66.14814814814815], [12.0, 77.3095238095238], [13.0, 77.56756756756758], [14.0, 75.96774193548387], [15.0, 122.0], [16.0, 180.72222222222223], [17.0, 136.9259259259259], [18.0, 111.31249999999999], [19.0, 108.35135135135134], [20.0, 129.70588235294116], [21.0, 126.08571428571427], [22.0, 164.44444444444443], [23.0, 223.8846153846154], [24.0, 150.94285714285715], [25.0, 124.84999999999998], [26.0, 148.24999999999994], [27.0, 157.66666666666669], [28.0, 269.4], [29.0, 394.05263157894734], [30.0, 278.59375000000006], [31.0, 203.44444444444446]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.44117827554471, 352.5920220926669]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 5102.666666666667, "minX": 1.79684544E12, "maxY": 34841.5, "series": [{"data": [[1.79684556E12, 32393.166666666668], [1.7968455E12, 34841.5], [1.79684544E12, 7934.633333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684556E12, 20831.933333333334], [1.7968455E12, 22407.233333333334], [1.79684544E12, 5102.666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684556E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 239.5383720930231, "minX": 1.79684544E12, "maxY": 396.65497153449047, "series": [{"data": [[1.79684556E12, 332.88892053546067], [1.7968455E12, 396.65497153449047], [1.79684544E12, 239.5383720930231]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684556E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 239.4982558139536, "minX": 1.79684544E12, "maxY": 396.64173176221453, "series": [{"data": [[1.79684556E12, 332.8823696952446], [1.7968455E12, 396.64173176221453], [1.79684544E12, 239.4982558139536]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684556E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79684544E12, "maxY": 5.531395348837197, "series": [{"data": [[1.79684556E12, 0.0], [1.7968455E12, 1.3593274195683824], [1.79684544E12, 5.531395348837197]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684556E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 27.0, "minX": 1.79684544E12, "maxY": 927.0, "series": [{"data": [[1.79684556E12, 678.0], [1.7968455E12, 927.0], [1.79684544E12, 787.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684556E12, 503.6999999999998], [1.7968455E12, 598.0], [1.79684544E12, 400.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684556E12, 606.3099999999986], [1.7968455E12, 790.46], [1.79684544E12, 627.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684556E12, 551.0], [1.7968455E12, 648.0], [1.79684544E12, 440.9499999999998]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684556E12, 164.0], [1.7968455E12, 183.0], [1.79684544E12, 27.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684556E12, 298.0], [1.7968455E12, 358.0], [1.79684544E12, 249.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684556E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 142.0, "minX": 66.0, "maxY": 832.5, "series": [{"data": [[66.0, 832.5], [69.0, 731.0], [73.0, 704.0], [77.0, 593.0], [82.0, 623.5], [80.0, 577.5], [84.0, 605.0], [87.0, 586.0], [91.0, 527.0], [89.0, 572.0], [88.0, 564.0], [90.0, 498.5], [95.0, 564.0], [93.0, 500.0], [96.0, 521.0], [97.0, 554.0], [100.0, 529.0], [101.0, 478.0], [104.0, 382.5], [107.0, 479.0], [109.0, 369.0], [110.0, 439.0], [112.0, 406.0], [119.0, 225.0], [117.0, 330.0], [116.0, 397.0], [125.0, 345.5], [126.0, 447.5], [132.0, 237.5], [131.0, 429.0], [128.0, 366.5], [135.0, 241.0], [130.0, 367.5], [129.0, 387.5], [143.0, 300.0], [140.0, 352.5], [141.0, 396.5], [137.0, 346.0], [151.0, 232.0], [145.0, 303.0], [148.0, 334.5], [144.0, 283.0], [150.0, 366.0], [155.0, 142.0], [153.0, 295.0], [158.0, 287.0], [154.0, 350.5], [159.0, 265.0], [157.0, 277.5], [162.0, 260.0], [161.0, 287.0], [160.0, 287.5], [167.0, 297.0], [164.0, 253.5], [163.0, 290.0], [165.0, 262.0], [171.0, 269.0], [174.0, 263.0], [169.0, 248.0], [172.0, 301.0], [173.0, 258.0], [170.0, 260.5], [176.0, 322.0], [179.0, 277.0], [188.0, 240.0], [191.0, 237.0], [190.0, 217.5], [189.0, 238.0], [184.0, 223.0], [185.0, 228.0], [194.0, 252.5], [197.0, 240.0], [196.0, 243.0], [195.0, 212.0], [201.0, 233.0], [203.0, 226.0], [208.0, 229.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 208.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 142.0, "minX": 66.0, "maxY": 832.5, "series": [{"data": [[66.0, 832.5], [69.0, 731.0], [73.0, 704.0], [77.0, 593.0], [82.0, 623.5], [80.0, 577.5], [84.0, 605.0], [87.0, 586.0], [91.0, 527.0], [89.0, 572.0], [88.0, 564.0], [90.0, 498.5], [95.0, 564.0], [93.0, 500.0], [96.0, 521.0], [97.0, 554.0], [100.0, 529.0], [101.0, 478.0], [104.0, 382.5], [107.0, 479.0], [109.0, 369.0], [110.0, 439.0], [112.0, 406.0], [119.0, 225.0], [117.0, 330.0], [116.0, 396.5], [125.0, 345.5], [126.0, 447.5], [132.0, 237.5], [131.0, 429.0], [128.0, 366.5], [135.0, 241.0], [130.0, 367.5], [129.0, 387.5], [143.0, 300.0], [140.0, 352.5], [141.0, 396.5], [137.0, 346.0], [151.0, 232.0], [145.0, 303.0], [148.0, 334.5], [144.0, 283.0], [150.0, 366.0], [155.0, 142.0], [153.0, 295.0], [158.0, 287.0], [154.0, 350.5], [159.0, 265.0], [157.0, 277.5], [162.0, 260.0], [161.0, 287.0], [160.0, 287.5], [167.0, 297.0], [164.0, 253.5], [163.0, 290.0], [165.0, 262.0], [171.0, 269.0], [174.0, 263.0], [169.0, 248.0], [172.0, 301.0], [173.0, 258.0], [170.0, 260.5], [176.0, 322.0], [179.0, 277.0], [188.0, 240.0], [191.0, 237.0], [190.0, 217.5], [189.0, 238.0], [184.0, 223.0], [185.0, 228.0], [194.0, 252.5], [197.0, 240.0], [196.0, 243.0], [195.0, 211.5], [201.0, 233.0], [203.0, 226.0], [208.0, 229.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 208.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 29.5, "minX": 1.79684544E12, "maxY": 125.86666666666666, "series": [{"data": [[1.79684556E12, 116.21666666666667], [1.7968455E12, 125.86666666666666], [1.79684544E12, 29.5]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684556E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 28.666666666666668, "minX": 1.79684544E12, "maxY": 125.88333333333334, "series": [{"data": [[1.79684556E12, 117.03333333333333], [1.7968455E12, 125.88333333333334], [1.79684544E12, 28.666666666666668]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684556E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 28.666666666666668, "minX": 1.79684544E12, "maxY": 125.88333333333334, "series": [{"data": [[1.79684556E12, 117.03333333333333], [1.7968455E12, 125.88333333333334], [1.79684544E12, 28.666666666666668]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684556E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 28.666666666666668, "minX": 1.79684544E12, "maxY": 125.88333333333334, "series": [{"data": [[1.79684556E12, 117.03333333333333], [1.7968455E12, 125.88333333333334], [1.79684544E12, 28.666666666666668]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684556E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

