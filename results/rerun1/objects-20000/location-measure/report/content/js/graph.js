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
        data: {"result": {"minY": 19.0, "minX": 0.0, "maxY": 1101.0, "series": [{"data": [[0.0, 19.0], [0.1, 35.0], [0.2, 41.0], [0.3, 46.0], [0.4, 49.0], [0.5, 52.0], [0.6, 58.0], [0.7, 63.0], [0.8, 69.0], [0.9, 75.0], [1.0, 78.0], [1.1, 82.0], [1.2, 85.0], [1.3, 88.0], [1.4, 92.0], [1.5, 94.0], [1.6, 98.0], [1.7, 105.0], [1.8, 108.0], [1.9, 113.0], [2.0, 116.0], [2.1, 120.0], [2.2, 125.0], [2.3, 132.0], [2.4, 139.0], [2.5, 143.0], [2.6, 147.0], [2.7, 152.0], [2.8, 157.0], [2.9, 162.0], [3.0, 166.0], [3.1, 171.0], [3.2, 177.0], [3.3, 181.0], [3.4, 185.0], [3.5, 189.0], [3.6, 192.0], [3.7, 194.0], [3.8, 198.0], [3.9, 199.0], [4.0, 200.0], [4.1, 201.0], [4.2, 203.0], [4.3, 204.0], [4.4, 205.0], [4.5, 206.0], [4.6, 207.0], [4.7, 208.0], [4.8, 209.0], [4.9, 210.0], [5.0, 211.0], [5.1, 211.0], [5.2, 212.0], [5.3, 212.0], [5.4, 213.0], [5.5, 213.0], [5.6, 214.0], [5.7, 215.0], [5.8, 215.0], [5.9, 216.0], [6.0, 216.0], [6.1, 216.0], [6.2, 217.0], [6.3, 217.0], [6.4, 218.0], [6.5, 218.0], [6.6, 219.0], [6.7, 219.0], [6.8, 219.0], [6.9, 220.0], [7.0, 220.0], [7.1, 220.0], [7.2, 221.0], [7.3, 221.0], [7.4, 221.0], [7.5, 222.0], [7.6, 222.0], [7.7, 222.0], [7.8, 223.0], [7.9, 223.0], [8.0, 223.0], [8.1, 224.0], [8.2, 224.0], [8.3, 224.0], [8.4, 224.0], [8.5, 225.0], [8.6, 225.0], [8.7, 225.0], [8.8, 226.0], [8.9, 226.0], [9.0, 226.0], [9.1, 226.0], [9.2, 227.0], [9.3, 227.0], [9.4, 227.0], [9.5, 228.0], [9.6, 228.0], [9.7, 228.0], [9.8, 229.0], [9.9, 229.0], [10.0, 229.0], [10.1, 230.0], [10.2, 230.0], [10.3, 230.0], [10.4, 230.0], [10.5, 231.0], [10.6, 231.0], [10.7, 231.0], [10.8, 231.0], [10.9, 232.0], [11.0, 232.0], [11.1, 232.0], [11.2, 233.0], [11.3, 233.0], [11.4, 233.0], [11.5, 233.0], [11.6, 233.0], [11.7, 234.0], [11.8, 234.0], [11.9, 234.0], [12.0, 234.0], [12.1, 235.0], [12.2, 235.0], [12.3, 235.0], [12.4, 236.0], [12.5, 236.0], [12.6, 236.0], [12.7, 236.0], [12.8, 237.0], [12.9, 237.0], [13.0, 237.0], [13.1, 238.0], [13.2, 238.0], [13.3, 238.0], [13.4, 238.0], [13.5, 238.0], [13.6, 239.0], [13.7, 239.0], [13.8, 239.0], [13.9, 239.0], [14.0, 240.0], [14.1, 240.0], [14.2, 240.0], [14.3, 240.0], [14.4, 241.0], [14.5, 241.0], [14.6, 241.0], [14.7, 241.0], [14.8, 242.0], [14.9, 242.0], [15.0, 242.0], [15.1, 242.0], [15.2, 242.0], [15.3, 243.0], [15.4, 243.0], [15.5, 243.0], [15.6, 244.0], [15.7, 244.0], [15.8, 244.0], [15.9, 245.0], [16.0, 245.0], [16.1, 245.0], [16.2, 245.0], [16.3, 246.0], [16.4, 246.0], [16.5, 246.0], [16.6, 246.0], [16.7, 247.0], [16.8, 247.0], [16.9, 247.0], [17.0, 247.0], [17.1, 248.0], [17.2, 248.0], [17.3, 248.0], [17.4, 249.0], [17.5, 249.0], [17.6, 249.0], [17.7, 249.0], [17.8, 250.0], [17.9, 250.0], [18.0, 250.0], [18.1, 250.0], [18.2, 251.0], [18.3, 251.0], [18.4, 251.0], [18.5, 252.0], [18.6, 252.0], [18.7, 252.0], [18.8, 252.0], [18.9, 253.0], [19.0, 253.0], [19.1, 253.0], [19.2, 253.0], [19.3, 254.0], [19.4, 254.0], [19.5, 254.0], [19.6, 254.0], [19.7, 254.0], [19.8, 255.0], [19.9, 255.0], [20.0, 255.0], [20.1, 255.0], [20.2, 255.0], [20.3, 256.0], [20.4, 256.0], [20.5, 256.0], [20.6, 256.0], [20.7, 256.0], [20.8, 257.0], [20.9, 257.0], [21.0, 257.0], [21.1, 257.0], [21.2, 258.0], [21.3, 258.0], [21.4, 258.0], [21.5, 259.0], [21.6, 259.0], [21.7, 259.0], [21.8, 259.0], [21.9, 259.0], [22.0, 260.0], [22.1, 260.0], [22.2, 260.0], [22.3, 260.0], [22.4, 261.0], [22.5, 261.0], [22.6, 261.0], [22.7, 261.0], [22.8, 262.0], [22.9, 262.0], [23.0, 262.0], [23.1, 262.0], [23.2, 263.0], [23.3, 263.0], [23.4, 263.0], [23.5, 263.0], [23.6, 263.0], [23.7, 264.0], [23.8, 264.0], [23.9, 264.0], [24.0, 264.0], [24.1, 264.0], [24.2, 265.0], [24.3, 265.0], [24.4, 265.0], [24.5, 265.0], [24.6, 265.0], [24.7, 265.0], [24.8, 266.0], [24.9, 266.0], [25.0, 266.0], [25.1, 266.0], [25.2, 266.0], [25.3, 266.0], [25.4, 267.0], [25.5, 267.0], [25.6, 267.0], [25.7, 267.0], [25.8, 267.0], [25.9, 267.0], [26.0, 268.0], [26.1, 268.0], [26.2, 268.0], [26.3, 268.0], [26.4, 268.0], [26.5, 269.0], [26.6, 269.0], [26.7, 269.0], [26.8, 269.0], [26.9, 269.0], [27.0, 270.0], [27.1, 270.0], [27.2, 270.0], [27.3, 270.0], [27.4, 270.0], [27.5, 271.0], [27.6, 271.0], [27.7, 271.0], [27.8, 271.0], [27.9, 271.0], [28.0, 271.0], [28.1, 272.0], [28.2, 272.0], [28.3, 272.0], [28.4, 272.0], [28.5, 272.0], [28.6, 273.0], [28.7, 273.0], [28.8, 273.0], [28.9, 273.0], [29.0, 273.0], [29.1, 273.0], [29.2, 274.0], [29.3, 274.0], [29.4, 274.0], [29.5, 274.0], [29.6, 274.0], [29.7, 275.0], [29.8, 275.0], [29.9, 275.0], [30.0, 276.0], [30.1, 276.0], [30.2, 276.0], [30.3, 276.0], [30.4, 276.0], [30.5, 277.0], [30.6, 277.0], [30.7, 277.0], [30.8, 277.0], [30.9, 278.0], [31.0, 278.0], [31.1, 278.0], [31.2, 278.0], [31.3, 279.0], [31.4, 279.0], [31.5, 279.0], [31.6, 279.0], [31.7, 280.0], [31.8, 280.0], [31.9, 280.0], [32.0, 280.0], [32.1, 280.0], [32.2, 281.0], [32.3, 281.0], [32.4, 281.0], [32.5, 281.0], [32.6, 282.0], [32.7, 282.0], [32.8, 282.0], [32.9, 282.0], [33.0, 283.0], [33.1, 283.0], [33.2, 283.0], [33.3, 283.0], [33.4, 284.0], [33.5, 284.0], [33.6, 284.0], [33.7, 284.0], [33.8, 285.0], [33.9, 285.0], [34.0, 285.0], [34.1, 286.0], [34.2, 286.0], [34.3, 286.0], [34.4, 286.0], [34.5, 287.0], [34.6, 287.0], [34.7, 287.0], [34.8, 287.0], [34.9, 288.0], [35.0, 288.0], [35.1, 288.0], [35.2, 289.0], [35.3, 289.0], [35.4, 289.0], [35.5, 290.0], [35.6, 290.0], [35.7, 290.0], [35.8, 291.0], [35.9, 291.0], [36.0, 291.0], [36.1, 292.0], [36.2, 292.0], [36.3, 292.0], [36.4, 292.0], [36.5, 293.0], [36.6, 293.0], [36.7, 293.0], [36.8, 294.0], [36.9, 294.0], [37.0, 294.0], [37.1, 294.0], [37.2, 295.0], [37.3, 295.0], [37.4, 295.0], [37.5, 296.0], [37.6, 296.0], [37.7, 296.0], [37.8, 297.0], [37.9, 297.0], [38.0, 297.0], [38.1, 298.0], [38.2, 298.0], [38.3, 298.0], [38.4, 299.0], [38.5, 299.0], [38.6, 299.0], [38.7, 300.0], [38.8, 300.0], [38.9, 300.0], [39.0, 300.0], [39.1, 301.0], [39.2, 301.0], [39.3, 301.0], [39.4, 302.0], [39.5, 302.0], [39.6, 302.0], [39.7, 303.0], [39.8, 303.0], [39.9, 303.0], [40.0, 303.0], [40.1, 304.0], [40.2, 304.0], [40.3, 304.0], [40.4, 305.0], [40.5, 305.0], [40.6, 305.0], [40.7, 305.0], [40.8, 306.0], [40.9, 306.0], [41.0, 306.0], [41.1, 306.0], [41.2, 307.0], [41.3, 307.0], [41.4, 307.0], [41.5, 307.0], [41.6, 308.0], [41.7, 308.0], [41.8, 308.0], [41.9, 309.0], [42.0, 309.0], [42.1, 309.0], [42.2, 309.0], [42.3, 310.0], [42.4, 310.0], [42.5, 310.0], [42.6, 311.0], [42.7, 311.0], [42.8, 311.0], [42.9, 311.0], [43.0, 312.0], [43.1, 312.0], [43.2, 312.0], [43.3, 312.0], [43.4, 313.0], [43.5, 313.0], [43.6, 313.0], [43.7, 313.0], [43.8, 314.0], [43.9, 314.0], [44.0, 314.0], [44.1, 315.0], [44.2, 315.0], [44.3, 315.0], [44.4, 316.0], [44.5, 316.0], [44.6, 316.0], [44.7, 316.0], [44.8, 317.0], [44.9, 317.0], [45.0, 318.0], [45.1, 318.0], [45.2, 318.0], [45.3, 319.0], [45.4, 319.0], [45.5, 319.0], [45.6, 320.0], [45.7, 320.0], [45.8, 320.0], [45.9, 321.0], [46.0, 321.0], [46.1, 321.0], [46.2, 322.0], [46.3, 322.0], [46.4, 322.0], [46.5, 323.0], [46.6, 323.0], [46.7, 323.0], [46.8, 324.0], [46.9, 325.0], [47.0, 325.0], [47.1, 325.0], [47.2, 326.0], [47.3, 326.0], [47.4, 327.0], [47.5, 327.0], [47.6, 327.0], [47.7, 328.0], [47.8, 328.0], [47.9, 328.0], [48.0, 328.0], [48.1, 329.0], [48.2, 329.0], [48.3, 329.0], [48.4, 330.0], [48.5, 330.0], [48.6, 331.0], [48.7, 331.0], [48.8, 331.0], [48.9, 332.0], [49.0, 332.0], [49.1, 333.0], [49.2, 333.0], [49.3, 333.0], [49.4, 334.0], [49.5, 334.0], [49.6, 335.0], [49.7, 335.0], [49.8, 336.0], [49.9, 336.0], [50.0, 337.0], [50.1, 337.0], [50.2, 337.0], [50.3, 338.0], [50.4, 338.0], [50.5, 338.0], [50.6, 339.0], [50.7, 339.0], [50.8, 339.0], [50.9, 340.0], [51.0, 340.0], [51.1, 341.0], [51.2, 341.0], [51.3, 341.0], [51.4, 342.0], [51.5, 342.0], [51.6, 343.0], [51.7, 343.0], [51.8, 344.0], [51.9, 344.0], [52.0, 345.0], [52.1, 345.0], [52.2, 345.0], [52.3, 346.0], [52.4, 346.0], [52.5, 347.0], [52.6, 347.0], [52.7, 347.0], [52.8, 348.0], [52.9, 348.0], [53.0, 349.0], [53.1, 349.0], [53.2, 349.0], [53.3, 350.0], [53.4, 350.0], [53.5, 350.0], [53.6, 351.0], [53.7, 351.0], [53.8, 352.0], [53.9, 352.0], [54.0, 352.0], [54.1, 353.0], [54.2, 353.0], [54.3, 353.0], [54.4, 353.0], [54.5, 354.0], [54.6, 354.0], [54.7, 355.0], [54.8, 355.0], [54.9, 356.0], [55.0, 356.0], [55.1, 356.0], [55.2, 357.0], [55.3, 357.0], [55.4, 357.0], [55.5, 358.0], [55.6, 358.0], [55.7, 358.0], [55.8, 359.0], [55.9, 359.0], [56.0, 359.0], [56.1, 360.0], [56.2, 360.0], [56.3, 361.0], [56.4, 361.0], [56.5, 361.0], [56.6, 362.0], [56.7, 362.0], [56.8, 362.0], [56.9, 363.0], [57.0, 363.0], [57.1, 364.0], [57.2, 364.0], [57.3, 365.0], [57.4, 365.0], [57.5, 366.0], [57.6, 366.0], [57.7, 366.0], [57.8, 367.0], [57.9, 367.0], [58.0, 368.0], [58.1, 368.0], [58.2, 369.0], [58.3, 369.0], [58.4, 370.0], [58.5, 370.0], [58.6, 371.0], [58.7, 371.0], [58.8, 372.0], [58.9, 372.0], [59.0, 373.0], [59.1, 373.0], [59.2, 374.0], [59.3, 375.0], [59.4, 375.0], [59.5, 376.0], [59.6, 376.0], [59.7, 377.0], [59.8, 377.0], [59.9, 377.0], [60.0, 378.0], [60.1, 379.0], [60.2, 379.0], [60.3, 380.0], [60.4, 380.0], [60.5, 381.0], [60.6, 381.0], [60.7, 382.0], [60.8, 382.0], [60.9, 382.0], [61.0, 383.0], [61.1, 383.0], [61.2, 384.0], [61.3, 384.0], [61.4, 385.0], [61.5, 385.0], [61.6, 385.0], [61.7, 386.0], [61.8, 386.0], [61.9, 387.0], [62.0, 387.0], [62.1, 387.0], [62.2, 388.0], [62.3, 388.0], [62.4, 388.0], [62.5, 389.0], [62.6, 390.0], [62.7, 390.0], [62.8, 390.0], [62.9, 391.0], [63.0, 391.0], [63.1, 392.0], [63.2, 392.0], [63.3, 393.0], [63.4, 393.0], [63.5, 394.0], [63.6, 394.0], [63.7, 394.0], [63.8, 395.0], [63.9, 395.0], [64.0, 396.0], [64.1, 396.0], [64.2, 397.0], [64.3, 397.0], [64.4, 397.0], [64.5, 398.0], [64.6, 398.0], [64.7, 399.0], [64.8, 400.0], [64.9, 400.0], [65.0, 400.0], [65.1, 401.0], [65.2, 401.0], [65.3, 401.0], [65.4, 402.0], [65.5, 402.0], [65.6, 403.0], [65.7, 403.0], [65.8, 403.0], [65.9, 403.0], [66.0, 404.0], [66.1, 404.0], [66.2, 405.0], [66.3, 405.0], [66.4, 405.0], [66.5, 406.0], [66.6, 406.0], [66.7, 407.0], [66.8, 407.0], [66.9, 407.0], [67.0, 408.0], [67.1, 408.0], [67.2, 409.0], [67.3, 409.0], [67.4, 409.0], [67.5, 410.0], [67.6, 410.0], [67.7, 410.0], [67.8, 410.0], [67.9, 411.0], [68.0, 411.0], [68.1, 412.0], [68.2, 412.0], [68.3, 413.0], [68.4, 413.0], [68.5, 413.0], [68.6, 414.0], [68.7, 414.0], [68.8, 414.0], [68.9, 415.0], [69.0, 415.0], [69.1, 416.0], [69.2, 416.0], [69.3, 417.0], [69.4, 417.0], [69.5, 418.0], [69.6, 418.0], [69.7, 419.0], [69.8, 419.0], [69.9, 419.0], [70.0, 420.0], [70.1, 420.0], [70.2, 421.0], [70.3, 421.0], [70.4, 421.0], [70.5, 422.0], [70.6, 422.0], [70.7, 423.0], [70.8, 423.0], [70.9, 424.0], [71.0, 424.0], [71.1, 425.0], [71.2, 425.0], [71.3, 426.0], [71.4, 426.0], [71.5, 427.0], [71.6, 427.0], [71.7, 428.0], [71.8, 429.0], [71.9, 429.0], [72.0, 430.0], [72.1, 430.0], [72.2, 431.0], [72.3, 431.0], [72.4, 431.0], [72.5, 432.0], [72.6, 432.0], [72.7, 433.0], [72.8, 434.0], [72.9, 434.0], [73.0, 435.0], [73.1, 435.0], [73.2, 436.0], [73.3, 436.0], [73.4, 437.0], [73.5, 437.0], [73.6, 438.0], [73.7, 438.0], [73.8, 439.0], [73.9, 439.0], [74.0, 439.0], [74.1, 440.0], [74.2, 440.0], [74.3, 441.0], [74.4, 441.0], [74.5, 441.0], [74.6, 442.0], [74.7, 443.0], [74.8, 443.0], [74.9, 443.0], [75.0, 444.0], [75.1, 444.0], [75.2, 445.0], [75.3, 445.0], [75.4, 446.0], [75.5, 446.0], [75.6, 446.0], [75.7, 447.0], [75.8, 447.0], [75.9, 448.0], [76.0, 448.0], [76.1, 449.0], [76.2, 449.0], [76.3, 450.0], [76.4, 450.0], [76.5, 451.0], [76.6, 452.0], [76.7, 452.0], [76.8, 453.0], [76.9, 453.0], [77.0, 454.0], [77.1, 455.0], [77.2, 455.0], [77.3, 456.0], [77.4, 456.0], [77.5, 457.0], [77.6, 458.0], [77.7, 458.0], [77.8, 459.0], [77.9, 459.0], [78.0, 460.0], [78.1, 461.0], [78.2, 461.0], [78.3, 462.0], [78.4, 463.0], [78.5, 463.0], [78.6, 464.0], [78.7, 464.0], [78.8, 465.0], [78.9, 465.0], [79.0, 466.0], [79.1, 466.0], [79.2, 467.0], [79.3, 467.0], [79.4, 468.0], [79.5, 469.0], [79.6, 469.0], [79.7, 470.0], [79.8, 471.0], [79.9, 472.0], [80.0, 472.0], [80.1, 473.0], [80.2, 474.0], [80.3, 475.0], [80.4, 476.0], [80.5, 476.0], [80.6, 477.0], [80.7, 478.0], [80.8, 479.0], [80.9, 480.0], [81.0, 480.0], [81.1, 481.0], [81.2, 482.0], [81.3, 483.0], [81.4, 484.0], [81.5, 485.0], [81.6, 485.0], [81.7, 486.0], [81.8, 487.0], [81.9, 488.0], [82.0, 489.0], [82.1, 489.0], [82.2, 490.0], [82.3, 491.0], [82.4, 491.0], [82.5, 492.0], [82.6, 492.0], [82.7, 493.0], [82.8, 494.0], [82.9, 495.0], [83.0, 496.0], [83.1, 496.0], [83.2, 497.0], [83.3, 498.0], [83.4, 499.0], [83.5, 499.0], [83.6, 500.0], [83.7, 501.0], [83.8, 502.0], [83.9, 503.0], [84.0, 504.0], [84.1, 505.0], [84.2, 506.0], [84.3, 507.0], [84.4, 507.0], [84.5, 508.0], [84.6, 509.0], [84.7, 509.0], [84.8, 511.0], [84.9, 511.0], [85.0, 512.0], [85.1, 513.0], [85.2, 514.0], [85.3, 515.0], [85.4, 516.0], [85.5, 517.0], [85.6, 518.0], [85.7, 519.0], [85.8, 519.0], [85.9, 520.0], [86.0, 521.0], [86.1, 522.0], [86.2, 523.0], [86.3, 524.0], [86.4, 525.0], [86.5, 526.0], [86.6, 527.0], [86.7, 528.0], [86.8, 528.0], [86.9, 529.0], [87.0, 530.0], [87.1, 531.0], [87.2, 532.0], [87.3, 533.0], [87.4, 534.0], [87.5, 535.0], [87.6, 536.0], [87.7, 537.0], [87.8, 538.0], [87.9, 539.0], [88.0, 541.0], [88.1, 542.0], [88.2, 543.0], [88.3, 544.0], [88.4, 545.0], [88.5, 546.0], [88.6, 547.0], [88.7, 547.0], [88.8, 548.0], [88.9, 549.0], [89.0, 550.0], [89.1, 551.0], [89.2, 552.0], [89.3, 553.0], [89.4, 555.0], [89.5, 556.0], [89.6, 557.0], [89.7, 558.0], [89.8, 559.0], [89.9, 560.0], [90.0, 561.0], [90.1, 562.0], [90.2, 563.0], [90.3, 564.0], [90.4, 565.0], [90.5, 566.0], [90.6, 567.0], [90.7, 569.0], [90.8, 569.0], [90.9, 571.0], [91.0, 572.0], [91.1, 574.0], [91.2, 574.0], [91.3, 575.0], [91.4, 576.0], [91.5, 577.0], [91.6, 578.0], [91.7, 579.0], [91.8, 581.0], [91.9, 582.0], [92.0, 583.0], [92.1, 584.0], [92.2, 586.0], [92.3, 587.0], [92.4, 589.0], [92.5, 591.0], [92.6, 591.0], [92.7, 592.0], [92.8, 593.0], [92.9, 594.0], [93.0, 595.0], [93.1, 596.0], [93.2, 598.0], [93.3, 599.0], [93.4, 600.0], [93.5, 602.0], [93.6, 603.0], [93.7, 605.0], [93.8, 606.0], [93.9, 607.0], [94.0, 609.0], [94.1, 610.0], [94.2, 612.0], [94.3, 614.0], [94.4, 616.0], [94.5, 617.0], [94.6, 619.0], [94.7, 621.0], [94.8, 622.0], [94.9, 624.0], [95.0, 626.0], [95.1, 629.0], [95.2, 630.0], [95.3, 633.0], [95.4, 636.0], [95.5, 639.0], [95.6, 641.0], [95.7, 644.0], [95.8, 646.0], [95.9, 649.0], [96.0, 652.0], [96.1, 653.0], [96.2, 655.0], [96.3, 659.0], [96.4, 661.0], [96.5, 662.0], [96.6, 664.0], [96.7, 666.0], [96.8, 668.0], [96.9, 670.0], [97.0, 672.0], [97.1, 675.0], [97.2, 679.0], [97.3, 681.0], [97.4, 683.0], [97.5, 685.0], [97.6, 686.0], [97.7, 689.0], [97.8, 691.0], [97.9, 693.0], [98.0, 697.0], [98.1, 700.0], [98.2, 706.0], [98.3, 714.0], [98.4, 718.0], [98.5, 724.0], [98.6, 730.0], [98.7, 735.0], [98.8, 741.0], [98.9, 744.0], [99.0, 747.0], [99.1, 753.0], [99.2, 760.0], [99.3, 769.0], [99.4, 778.0], [99.5, 786.0], [99.6, 795.0], [99.7, 800.0], [99.8, 844.0], [99.9, 909.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 5466.0, "series": [{"data": [[0.0, 255.0], [1100.0, 1.0], [600.0, 753.0], [300.0, 4105.0], [700.0, 252.0], [400.0, 2948.0], [100.0, 363.0], [200.0, 5466.0], [800.0, 25.0], [900.0, 21.0], [500.0, 1539.0], [1000.0, 1.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2569.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13160.0, "series": [{"data": [[0.0, 13160.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2569.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.01072780816149, "minX": 1.7968557E12, "maxY": 50.0, "series": [{"data": [[1.7968557E12, 45.01072780816149], [1.79685582E12, 49.677419354838726], [1.79685576E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685582E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 51.116279069767444, "minX": 1.0, "maxY": 536.6666666666666, "series": [{"data": [[32.0, 409.80000000000007], [33.0, 257.6571428571428], [34.0, 189.8947368421053], [35.0, 172.08571428571432], [36.0, 237.87499999999997], [37.0, 298.8148148148147], [38.0, 294.2173913043478], [39.0, 315.8928571428572], [40.0, 271.61764705882354], [41.0, 242.63636363636363], [42.0, 242.88888888888889], [43.0, 347.2380952380952], [44.0, 445.25000000000006], [45.0, 482.12499999999994], [46.0, 425.6785714285714], [47.0, 330.23809523809524], [48.0, 408.75], [49.0, 536.6666666666666], [50.0, 377.03403034030373], [7.0, 367.14285714285717], [8.0, 256.62500000000006], [9.0, 51.116279069767444], [10.0, 57.315789473684205], [11.0, 86.87499999999999], [12.0, 125.21052631578947], [13.0, 123.66666666666667], [14.0, 109.99999999999999], [15.0, 126.53571428571428], [16.0, 103.37931034482759], [1.0, 338.0], [17.0, 160.65], [18.0, 187.66666666666669], [19.0, 175.51851851851848], [20.0, 113.92105263157897], [21.0, 104.96774193548386], [22.0, 132.14285714285714], [23.0, 108.275], [24.0, 176.88888888888889], [25.0, 265.625], [26.0, 348.92857142857144], [27.0, 284.34482758620686], [28.0, 216.17857142857147], [29.0, 159.6052631578948], [30.0, 204.05], [31.0, 304.6923076923076]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.41509314005974, 365.4940555661506]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 11127.966666666667, "minX": 1.7968557E12, "maxY": 33324.4, "series": [{"data": [[1.7968557E12, 21930.616666666665], [1.79685582E12, 17303.35], [1.79685576E12, 33324.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968557E12, 14103.533333333333], [1.79685582E12, 11127.966666666667], [1.79685576E12, 21431.2]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685582E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 313.5898190997059, "minX": 1.7968557E12, "maxY": 414.9577796234769, "series": [{"data": [[1.7968557E12, 313.5898190997059], [1.79685582E12, 336.01572913889567], [1.79685576E12, 414.9577796234769]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685582E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 313.56794278502343, "minX": 1.7968557E12, "maxY": 414.9491971207085, "series": [{"data": [[1.7968557E12, 313.56794278502343], [1.79685582E12, 336.00906424953274], [1.79685576E12, 414.9491971207085]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685582E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968557E12, "maxY": 2.4053428691628045, "series": [{"data": [[1.7968557E12, 2.4053428691628045], [1.79685582E12, 0.0], [1.79685576E12, 1.6488095238095166]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685582E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 19.0, "minX": 1.7968557E12, "maxY": 1101.0, "series": [{"data": [[1.7968557E12, 1101.0], [1.79685582E12, 695.0], [1.79685576E12, 890.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968557E12, 467.5], [1.79685582E12, 479.0], [1.79685576E12, 620.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968557E12, 647.2499999999991], [1.79685582E12, 644.0], [1.79685576E12, 773.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968557E12, 514.25], [1.79685582E12, 536.3999999999996], [1.79685576E12, 683.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968557E12, 19.0], [1.79685582E12, 188.0], [1.79685576E12, 203.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968557E12, 297.0], [1.79685582E12, 299.0], [1.79685576E12, 384.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685582E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 47.0, "minX": 45.0, "maxY": 694.5, "series": [{"data": [[45.0, 281.0], [67.0, 688.5], [72.0, 590.0], [75.0, 689.0], [78.0, 694.5], [77.0, 544.0], [82.0, 611.5], [81.0, 558.0], [90.0, 593.5], [91.0, 548.5], [92.0, 571.5], [103.0, 47.0], [101.0, 419.0], [107.0, 469.0], [105.0, 311.0], [111.0, 475.0], [110.0, 582.0], [109.0, 445.0], [108.0, 521.5], [115.0, 199.0], [113.0, 340.0], [112.0, 379.5], [118.0, 386.0], [119.0, 417.0], [117.0, 451.0], [122.0, 394.0], [121.0, 406.5], [120.0, 412.5], [127.0, 339.5], [125.0, 304.0], [124.0, 390.0], [126.0, 409.5], [131.0, 308.0], [128.0, 387.5], [133.0, 349.0], [132.0, 385.0], [134.0, 397.0], [130.0, 369.5], [143.0, 113.0], [139.0, 189.0], [142.0, 352.0], [136.0, 335.0], [140.0, 440.0], [150.0, 350.0], [146.0, 282.0], [144.0, 329.5], [149.0, 297.0], [151.0, 277.0], [145.0, 285.0], [147.0, 250.0], [153.0, 336.0], [157.0, 303.5], [155.0, 286.5], [152.0, 353.0], [158.0, 315.0], [154.0, 311.5], [163.0, 377.0], [166.0, 282.0], [160.0, 303.0], [162.0, 283.0], [161.0, 256.0], [164.0, 269.0], [171.0, 291.0], [169.0, 277.0], [175.0, 250.0], [173.0, 243.0], [180.0, 257.5], [179.0, 269.0], [186.0, 231.0], [184.0, 241.0], [193.0, 230.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 193.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 47.0, "minX": 45.0, "maxY": 694.5, "series": [{"data": [[45.0, 281.0], [67.0, 688.5], [72.0, 590.0], [75.0, 689.0], [78.0, 694.5], [77.0, 544.0], [82.0, 611.5], [81.0, 558.0], [90.0, 593.5], [91.0, 548.5], [92.0, 571.5], [103.0, 47.0], [101.0, 419.0], [107.0, 469.0], [105.0, 311.0], [111.0, 475.0], [110.0, 582.0], [109.0, 445.0], [108.0, 521.5], [115.0, 199.0], [113.0, 340.0], [112.0, 379.5], [118.0, 386.0], [119.0, 417.0], [117.0, 451.0], [122.0, 394.0], [121.0, 406.5], [120.0, 412.5], [127.0, 339.5], [125.0, 304.0], [124.0, 390.0], [126.0, 409.5], [131.0, 308.0], [128.0, 387.5], [133.0, 349.0], [132.0, 385.0], [134.0, 397.0], [130.0, 369.5], [143.0, 113.0], [139.0, 189.0], [142.0, 352.0], [136.0, 335.0], [140.0, 440.0], [150.0, 350.0], [146.0, 282.0], [144.0, 329.5], [149.0, 297.0], [151.0, 277.0], [145.0, 285.0], [147.0, 250.0], [153.0, 336.0], [157.0, 303.5], [155.0, 286.5], [152.0, 353.0], [158.0, 315.0], [154.0, 311.5], [163.0, 377.0], [166.0, 282.0], [160.0, 303.0], [162.0, 283.0], [161.0, 256.0], [164.0, 269.0], [171.0, 291.0], [169.0, 277.0], [175.0, 250.0], [173.0, 243.0], [180.0, 257.5], [179.0, 269.0], [186.0, 231.0], [184.0, 241.0], [193.0, 230.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 193.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 61.68333333333333, "minX": 1.7968557E12, "maxY": 120.4, "series": [{"data": [[1.7968557E12, 80.06666666666666], [1.79685582E12, 61.68333333333333], [1.79685576E12, 120.4]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685582E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 62.516666666666666, "minX": 1.7968557E12, "maxY": 120.4, "series": [{"data": [[1.7968557E12, 79.23333333333333], [1.79685582E12, 62.516666666666666], [1.79685576E12, 120.4]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685582E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 62.516666666666666, "minX": 1.7968557E12, "maxY": 120.4, "series": [{"data": [[1.7968557E12, 79.23333333333333], [1.79685582E12, 62.516666666666666], [1.79685576E12, 120.4]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685582E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 62.516666666666666, "minX": 1.7968557E12, "maxY": 120.4, "series": [{"data": [[1.7968557E12, 79.23333333333333], [1.79685582E12, 62.516666666666666], [1.79685576E12, 120.4]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685582E12, "title": "Total Transactions Per Second"}},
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

