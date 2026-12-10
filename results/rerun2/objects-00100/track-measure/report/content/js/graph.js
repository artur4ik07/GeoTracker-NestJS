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
        data: {"result": {"minY": 17.0, "minX": 0.0, "maxY": 1120.0, "series": [{"data": [[0.0, 17.0], [0.1, 32.0], [0.2, 39.0], [0.3, 50.0], [0.4, 60.0], [0.5, 66.0], [0.6, 74.0], [0.7, 78.0], [0.8, 84.0], [0.9, 87.0], [1.0, 89.0], [1.1, 92.0], [1.2, 94.0], [1.3, 98.0], [1.4, 100.0], [1.5, 103.0], [1.6, 105.0], [1.7, 106.0], [1.8, 109.0], [1.9, 111.0], [2.0, 115.0], [2.1, 116.0], [2.2, 117.0], [2.3, 119.0], [2.4, 120.0], [2.5, 122.0], [2.6, 124.0], [2.7, 124.0], [2.8, 125.0], [2.9, 127.0], [3.0, 128.0], [3.1, 130.0], [3.2, 132.0], [3.3, 134.0], [3.4, 137.0], [3.5, 138.0], [3.6, 139.0], [3.7, 141.0], [3.8, 143.0], [3.9, 145.0], [4.0, 146.0], [4.1, 147.0], [4.2, 148.0], [4.3, 149.0], [4.4, 150.0], [4.5, 151.0], [4.6, 153.0], [4.7, 154.0], [4.8, 155.0], [4.9, 157.0], [5.0, 158.0], [5.1, 160.0], [5.2, 162.0], [5.3, 163.0], [5.4, 164.0], [5.5, 166.0], [5.6, 167.0], [5.7, 168.0], [5.8, 169.0], [5.9, 170.0], [6.0, 171.0], [6.1, 173.0], [6.2, 173.0], [6.3, 175.0], [6.4, 176.0], [6.5, 177.0], [6.6, 178.0], [6.7, 180.0], [6.8, 181.0], [6.9, 183.0], [7.0, 184.0], [7.1, 185.0], [7.2, 187.0], [7.3, 188.0], [7.4, 189.0], [7.5, 190.0], [7.6, 191.0], [7.7, 192.0], [7.8, 193.0], [7.9, 194.0], [8.0, 195.0], [8.1, 196.0], [8.2, 197.0], [8.3, 197.0], [8.4, 200.0], [8.5, 201.0], [8.6, 201.0], [8.7, 203.0], [8.8, 204.0], [8.9, 205.0], [9.0, 206.0], [9.1, 207.0], [9.2, 208.0], [9.3, 209.0], [9.4, 210.0], [9.5, 211.0], [9.6, 211.0], [9.7, 212.0], [9.8, 213.0], [9.9, 213.0], [10.0, 214.0], [10.1, 215.0], [10.2, 216.0], [10.3, 217.0], [10.4, 218.0], [10.5, 219.0], [10.6, 219.0], [10.7, 220.0], [10.8, 220.0], [10.9, 221.0], [11.0, 222.0], [11.1, 223.0], [11.2, 224.0], [11.3, 224.0], [11.4, 225.0], [11.5, 225.0], [11.6, 226.0], [11.7, 226.0], [11.8, 227.0], [11.9, 227.0], [12.0, 228.0], [12.1, 229.0], [12.2, 229.0], [12.3, 230.0], [12.4, 230.0], [12.5, 231.0], [12.6, 231.0], [12.7, 232.0], [12.8, 233.0], [12.9, 233.0], [13.0, 234.0], [13.1, 234.0], [13.2, 234.0], [13.3, 235.0], [13.4, 236.0], [13.5, 236.0], [13.6, 237.0], [13.7, 237.0], [13.8, 238.0], [13.9, 239.0], [14.0, 239.0], [14.1, 240.0], [14.2, 241.0], [14.3, 241.0], [14.4, 242.0], [14.5, 242.0], [14.6, 243.0], [14.7, 244.0], [14.8, 244.0], [14.9, 245.0], [15.0, 245.0], [15.1, 246.0], [15.2, 247.0], [15.3, 247.0], [15.4, 247.0], [15.5, 248.0], [15.6, 248.0], [15.7, 249.0], [15.8, 249.0], [15.9, 250.0], [16.0, 250.0], [16.1, 251.0], [16.2, 251.0], [16.3, 251.0], [16.4, 251.0], [16.5, 252.0], [16.6, 252.0], [16.7, 253.0], [16.8, 253.0], [16.9, 254.0], [17.0, 254.0], [17.1, 254.0], [17.2, 255.0], [17.3, 255.0], [17.4, 255.0], [17.5, 256.0], [17.6, 256.0], [17.7, 257.0], [17.8, 257.0], [17.9, 258.0], [18.0, 258.0], [18.1, 259.0], [18.2, 259.0], [18.3, 259.0], [18.4, 260.0], [18.5, 260.0], [18.6, 261.0], [18.7, 261.0], [18.8, 261.0], [18.9, 261.0], [19.0, 262.0], [19.1, 262.0], [19.2, 263.0], [19.3, 263.0], [19.4, 263.0], [19.5, 264.0], [19.6, 264.0], [19.7, 265.0], [19.8, 265.0], [19.9, 265.0], [20.0, 266.0], [20.1, 266.0], [20.2, 267.0], [20.3, 267.0], [20.4, 268.0], [20.5, 268.0], [20.6, 268.0], [20.7, 269.0], [20.8, 269.0], [20.9, 270.0], [21.0, 270.0], [21.1, 270.0], [21.2, 271.0], [21.3, 272.0], [21.4, 272.0], [21.5, 273.0], [21.6, 273.0], [21.7, 273.0], [21.8, 274.0], [21.9, 274.0], [22.0, 274.0], [22.1, 275.0], [22.2, 275.0], [22.3, 276.0], [22.4, 276.0], [22.5, 277.0], [22.6, 277.0], [22.7, 277.0], [22.8, 278.0], [22.9, 278.0], [23.0, 279.0], [23.1, 279.0], [23.2, 280.0], [23.3, 281.0], [23.4, 281.0], [23.5, 282.0], [23.6, 282.0], [23.7, 283.0], [23.8, 283.0], [23.9, 283.0], [24.0, 284.0], [24.1, 284.0], [24.2, 285.0], [24.3, 285.0], [24.4, 286.0], [24.5, 286.0], [24.6, 287.0], [24.7, 287.0], [24.8, 288.0], [24.9, 288.0], [25.0, 289.0], [25.1, 289.0], [25.2, 289.0], [25.3, 290.0], [25.4, 291.0], [25.5, 291.0], [25.6, 291.0], [25.7, 292.0], [25.8, 292.0], [25.9, 292.0], [26.0, 293.0], [26.1, 293.0], [26.2, 294.0], [26.3, 294.0], [26.4, 294.0], [26.5, 295.0], [26.6, 295.0], [26.7, 295.0], [26.8, 296.0], [26.9, 296.0], [27.0, 297.0], [27.1, 297.0], [27.2, 298.0], [27.3, 298.0], [27.4, 298.0], [27.5, 299.0], [27.6, 299.0], [27.7, 299.0], [27.8, 300.0], [27.9, 300.0], [28.0, 300.0], [28.1, 301.0], [28.2, 301.0], [28.3, 301.0], [28.4, 302.0], [28.5, 302.0], [28.6, 302.0], [28.7, 303.0], [28.8, 303.0], [28.9, 303.0], [29.0, 304.0], [29.1, 304.0], [29.2, 304.0], [29.3, 305.0], [29.4, 305.0], [29.5, 306.0], [29.6, 306.0], [29.7, 307.0], [29.8, 307.0], [29.9, 307.0], [30.0, 308.0], [30.1, 308.0], [30.2, 309.0], [30.3, 309.0], [30.4, 309.0], [30.5, 309.0], [30.6, 310.0], [30.7, 310.0], [30.8, 310.0], [30.9, 311.0], [31.0, 311.0], [31.1, 311.0], [31.2, 311.0], [31.3, 312.0], [31.4, 312.0], [31.5, 312.0], [31.6, 312.0], [31.7, 313.0], [31.8, 313.0], [31.9, 313.0], [32.0, 314.0], [32.1, 314.0], [32.2, 315.0], [32.3, 315.0], [32.4, 315.0], [32.5, 315.0], [32.6, 316.0], [32.7, 316.0], [32.8, 317.0], [32.9, 317.0], [33.0, 317.0], [33.1, 318.0], [33.2, 318.0], [33.3, 318.0], [33.4, 319.0], [33.5, 319.0], [33.6, 320.0], [33.7, 320.0], [33.8, 320.0], [33.9, 321.0], [34.0, 321.0], [34.1, 321.0], [34.2, 322.0], [34.3, 322.0], [34.4, 323.0], [34.5, 323.0], [34.6, 323.0], [34.7, 324.0], [34.8, 324.0], [34.9, 325.0], [35.0, 325.0], [35.1, 325.0], [35.2, 326.0], [35.3, 326.0], [35.4, 326.0], [35.5, 327.0], [35.6, 327.0], [35.7, 327.0], [35.8, 328.0], [35.9, 328.0], [36.0, 328.0], [36.1, 329.0], [36.2, 329.0], [36.3, 329.0], [36.4, 330.0], [36.5, 330.0], [36.6, 330.0], [36.7, 331.0], [36.8, 331.0], [36.9, 332.0], [37.0, 332.0], [37.1, 333.0], [37.2, 333.0], [37.3, 333.0], [37.4, 334.0], [37.5, 334.0], [37.6, 335.0], [37.7, 335.0], [37.8, 336.0], [37.9, 336.0], [38.0, 336.0], [38.1, 337.0], [38.2, 337.0], [38.3, 338.0], [38.4, 338.0], [38.5, 338.0], [38.6, 338.0], [38.7, 339.0], [38.8, 339.0], [38.9, 339.0], [39.0, 340.0], [39.1, 340.0], [39.2, 340.0], [39.3, 340.0], [39.4, 341.0], [39.5, 341.0], [39.6, 341.0], [39.7, 342.0], [39.8, 342.0], [39.9, 342.0], [40.0, 343.0], [40.1, 343.0], [40.2, 343.0], [40.3, 344.0], [40.4, 344.0], [40.5, 344.0], [40.6, 344.0], [40.7, 344.0], [40.8, 345.0], [40.9, 345.0], [41.0, 345.0], [41.1, 346.0], [41.2, 346.0], [41.3, 346.0], [41.4, 347.0], [41.5, 347.0], [41.6, 347.0], [41.7, 347.0], [41.8, 348.0], [41.9, 348.0], [42.0, 348.0], [42.1, 348.0], [42.2, 348.0], [42.3, 349.0], [42.4, 349.0], [42.5, 349.0], [42.6, 350.0], [42.7, 350.0], [42.8, 350.0], [42.9, 351.0], [43.0, 351.0], [43.1, 352.0], [43.2, 352.0], [43.3, 352.0], [43.4, 352.0], [43.5, 353.0], [43.6, 353.0], [43.7, 353.0], [43.8, 353.0], [43.9, 354.0], [44.0, 354.0], [44.1, 354.0], [44.2, 354.0], [44.3, 354.0], [44.4, 355.0], [44.5, 355.0], [44.6, 355.0], [44.7, 355.0], [44.8, 356.0], [44.9, 356.0], [45.0, 356.0], [45.1, 356.0], [45.2, 357.0], [45.3, 357.0], [45.4, 357.0], [45.5, 357.0], [45.6, 357.0], [45.7, 358.0], [45.8, 358.0], [45.9, 358.0], [46.0, 359.0], [46.1, 359.0], [46.2, 359.0], [46.3, 359.0], [46.4, 360.0], [46.5, 360.0], [46.6, 360.0], [46.7, 360.0], [46.8, 361.0], [46.9, 361.0], [47.0, 361.0], [47.1, 361.0], [47.2, 361.0], [47.3, 362.0], [47.4, 362.0], [47.5, 362.0], [47.6, 362.0], [47.7, 363.0], [47.8, 363.0], [47.9, 363.0], [48.0, 363.0], [48.1, 364.0], [48.2, 364.0], [48.3, 364.0], [48.4, 364.0], [48.5, 365.0], [48.6, 365.0], [48.7, 365.0], [48.8, 366.0], [48.9, 366.0], [49.0, 366.0], [49.1, 366.0], [49.2, 366.0], [49.3, 367.0], [49.4, 367.0], [49.5, 367.0], [49.6, 368.0], [49.7, 368.0], [49.8, 368.0], [49.9, 369.0], [50.0, 369.0], [50.1, 369.0], [50.2, 370.0], [50.3, 370.0], [50.4, 370.0], [50.5, 371.0], [50.6, 371.0], [50.7, 371.0], [50.8, 371.0], [50.9, 372.0], [51.0, 372.0], [51.1, 372.0], [51.2, 372.0], [51.3, 373.0], [51.4, 373.0], [51.5, 373.0], [51.6, 374.0], [51.7, 374.0], [51.8, 374.0], [51.9, 374.0], [52.0, 375.0], [52.1, 375.0], [52.2, 375.0], [52.3, 375.0], [52.4, 376.0], [52.5, 376.0], [52.6, 376.0], [52.7, 376.0], [52.8, 377.0], [52.9, 377.0], [53.0, 377.0], [53.1, 378.0], [53.2, 378.0], [53.3, 378.0], [53.4, 379.0], [53.5, 379.0], [53.6, 379.0], [53.7, 380.0], [53.8, 380.0], [53.9, 380.0], [54.0, 380.0], [54.1, 381.0], [54.2, 381.0], [54.3, 381.0], [54.4, 382.0], [54.5, 382.0], [54.6, 383.0], [54.7, 383.0], [54.8, 383.0], [54.9, 383.0], [55.0, 384.0], [55.1, 384.0], [55.2, 384.0], [55.3, 384.0], [55.4, 385.0], [55.5, 385.0], [55.6, 385.0], [55.7, 385.0], [55.8, 385.0], [55.9, 386.0], [56.0, 386.0], [56.1, 386.0], [56.2, 387.0], [56.3, 387.0], [56.4, 387.0], [56.5, 387.0], [56.6, 388.0], [56.7, 388.0], [56.8, 388.0], [56.9, 388.0], [57.0, 389.0], [57.1, 389.0], [57.2, 389.0], [57.3, 390.0], [57.4, 390.0], [57.5, 390.0], [57.6, 390.0], [57.7, 391.0], [57.8, 391.0], [57.9, 391.0], [58.0, 391.0], [58.1, 392.0], [58.2, 392.0], [58.3, 392.0], [58.4, 393.0], [58.5, 393.0], [58.6, 393.0], [58.7, 394.0], [58.8, 394.0], [58.9, 394.0], [59.0, 395.0], [59.1, 395.0], [59.2, 395.0], [59.3, 396.0], [59.4, 396.0], [59.5, 396.0], [59.6, 396.0], [59.7, 397.0], [59.8, 397.0], [59.9, 397.0], [60.0, 398.0], [60.1, 398.0], [60.2, 398.0], [60.3, 398.0], [60.4, 399.0], [60.5, 399.0], [60.6, 399.0], [60.7, 399.0], [60.8, 400.0], [60.9, 400.0], [61.0, 400.0], [61.1, 400.0], [61.2, 401.0], [61.3, 401.0], [61.4, 401.0], [61.5, 401.0], [61.6, 402.0], [61.7, 402.0], [61.8, 402.0], [61.9, 402.0], [62.0, 403.0], [62.1, 403.0], [62.2, 403.0], [62.3, 404.0], [62.4, 404.0], [62.5, 405.0], [62.6, 405.0], [62.7, 405.0], [62.8, 405.0], [62.9, 406.0], [63.0, 406.0], [63.1, 406.0], [63.2, 406.0], [63.3, 407.0], [63.4, 407.0], [63.5, 407.0], [63.6, 408.0], [63.7, 408.0], [63.8, 408.0], [63.9, 409.0], [64.0, 409.0], [64.1, 409.0], [64.2, 410.0], [64.3, 410.0], [64.4, 410.0], [64.5, 410.0], [64.6, 411.0], [64.7, 411.0], [64.8, 412.0], [64.9, 412.0], [65.0, 412.0], [65.1, 413.0], [65.2, 413.0], [65.3, 413.0], [65.4, 414.0], [65.5, 414.0], [65.6, 414.0], [65.7, 415.0], [65.8, 415.0], [65.9, 415.0], [66.0, 416.0], [66.1, 416.0], [66.2, 416.0], [66.3, 417.0], [66.4, 417.0], [66.5, 417.0], [66.6, 418.0], [66.7, 418.0], [66.8, 418.0], [66.9, 419.0], [67.0, 419.0], [67.1, 419.0], [67.2, 420.0], [67.3, 420.0], [67.4, 420.0], [67.5, 421.0], [67.6, 421.0], [67.7, 421.0], [67.8, 422.0], [67.9, 422.0], [68.0, 422.0], [68.1, 423.0], [68.2, 423.0], [68.3, 424.0], [68.4, 424.0], [68.5, 424.0], [68.6, 425.0], [68.7, 425.0], [68.8, 425.0], [68.9, 426.0], [69.0, 426.0], [69.1, 426.0], [69.2, 427.0], [69.3, 427.0], [69.4, 428.0], [69.5, 428.0], [69.6, 428.0], [69.7, 429.0], [69.8, 429.0], [69.9, 430.0], [70.0, 430.0], [70.1, 431.0], [70.2, 431.0], [70.3, 431.0], [70.4, 432.0], [70.5, 432.0], [70.6, 432.0], [70.7, 433.0], [70.8, 433.0], [70.9, 434.0], [71.0, 434.0], [71.1, 434.0], [71.2, 435.0], [71.3, 435.0], [71.4, 435.0], [71.5, 436.0], [71.6, 436.0], [71.7, 436.0], [71.8, 437.0], [71.9, 437.0], [72.0, 437.0], [72.1, 438.0], [72.2, 438.0], [72.3, 438.0], [72.4, 439.0], [72.5, 439.0], [72.6, 440.0], [72.7, 440.0], [72.8, 440.0], [72.9, 441.0], [73.0, 441.0], [73.1, 441.0], [73.2, 442.0], [73.3, 442.0], [73.4, 443.0], [73.5, 443.0], [73.6, 443.0], [73.7, 444.0], [73.8, 444.0], [73.9, 445.0], [74.0, 445.0], [74.1, 445.0], [74.2, 446.0], [74.3, 446.0], [74.4, 446.0], [74.5, 447.0], [74.6, 447.0], [74.7, 448.0], [74.8, 448.0], [74.9, 448.0], [75.0, 449.0], [75.1, 449.0], [75.2, 449.0], [75.3, 449.0], [75.4, 450.0], [75.5, 450.0], [75.6, 450.0], [75.7, 451.0], [75.8, 451.0], [75.9, 451.0], [76.0, 452.0], [76.1, 452.0], [76.2, 453.0], [76.3, 453.0], [76.4, 453.0], [76.5, 454.0], [76.6, 454.0], [76.7, 455.0], [76.8, 455.0], [76.9, 456.0], [77.0, 456.0], [77.1, 456.0], [77.2, 457.0], [77.3, 457.0], [77.4, 457.0], [77.5, 458.0], [77.6, 458.0], [77.7, 458.0], [77.8, 459.0], [77.9, 459.0], [78.0, 459.0], [78.1, 460.0], [78.2, 460.0], [78.3, 461.0], [78.4, 461.0], [78.5, 461.0], [78.6, 462.0], [78.7, 462.0], [78.8, 463.0], [78.9, 463.0], [79.0, 464.0], [79.1, 464.0], [79.2, 464.0], [79.3, 465.0], [79.4, 465.0], [79.5, 465.0], [79.6, 466.0], [79.7, 466.0], [79.8, 466.0], [79.9, 467.0], [80.0, 467.0], [80.1, 467.0], [80.2, 468.0], [80.3, 468.0], [80.4, 468.0], [80.5, 469.0], [80.6, 470.0], [80.7, 470.0], [80.8, 471.0], [80.9, 471.0], [81.0, 472.0], [81.1, 472.0], [81.2, 473.0], [81.3, 473.0], [81.4, 474.0], [81.5, 474.0], [81.6, 475.0], [81.7, 476.0], [81.8, 477.0], [81.9, 477.0], [82.0, 478.0], [82.1, 478.0], [82.2, 479.0], [82.3, 479.0], [82.4, 480.0], [82.5, 481.0], [82.6, 481.0], [82.7, 482.0], [82.8, 482.0], [82.9, 483.0], [83.0, 483.0], [83.1, 484.0], [83.2, 484.0], [83.3, 485.0], [83.4, 485.0], [83.5, 486.0], [83.6, 486.0], [83.7, 487.0], [83.8, 487.0], [83.9, 488.0], [84.0, 488.0], [84.1, 489.0], [84.2, 489.0], [84.3, 490.0], [84.4, 491.0], [84.5, 491.0], [84.6, 492.0], [84.7, 492.0], [84.8, 493.0], [84.9, 493.0], [85.0, 494.0], [85.1, 495.0], [85.2, 496.0], [85.3, 496.0], [85.4, 497.0], [85.5, 498.0], [85.6, 499.0], [85.7, 499.0], [85.8, 500.0], [85.9, 501.0], [86.0, 501.0], [86.1, 502.0], [86.2, 503.0], [86.3, 503.0], [86.4, 504.0], [86.5, 505.0], [86.6, 505.0], [86.7, 506.0], [86.8, 506.0], [86.9, 508.0], [87.0, 508.0], [87.1, 509.0], [87.2, 511.0], [87.3, 511.0], [87.4, 513.0], [87.5, 514.0], [87.6, 516.0], [87.7, 517.0], [87.8, 518.0], [87.9, 519.0], [88.0, 520.0], [88.1, 522.0], [88.2, 523.0], [88.3, 524.0], [88.4, 526.0], [88.5, 528.0], [88.6, 529.0], [88.7, 531.0], [88.8, 532.0], [88.9, 534.0], [89.0, 535.0], [89.1, 537.0], [89.2, 538.0], [89.3, 539.0], [89.4, 541.0], [89.5, 542.0], [89.6, 543.0], [89.7, 545.0], [89.8, 547.0], [89.9, 550.0], [90.0, 551.0], [90.1, 553.0], [90.2, 554.0], [90.3, 555.0], [90.4, 557.0], [90.5, 558.0], [90.6, 559.0], [90.7, 561.0], [90.8, 563.0], [90.9, 564.0], [91.0, 566.0], [91.1, 567.0], [91.2, 569.0], [91.3, 571.0], [91.4, 573.0], [91.5, 575.0], [91.6, 577.0], [91.7, 578.0], [91.8, 580.0], [91.9, 581.0], [92.0, 583.0], [92.1, 585.0], [92.2, 586.0], [92.3, 588.0], [92.4, 591.0], [92.5, 592.0], [92.6, 594.0], [92.7, 596.0], [92.8, 597.0], [92.9, 599.0], [93.0, 600.0], [93.1, 602.0], [93.2, 603.0], [93.3, 605.0], [93.4, 607.0], [93.5, 609.0], [93.6, 611.0], [93.7, 613.0], [93.8, 615.0], [93.9, 617.0], [94.0, 619.0], [94.1, 621.0], [94.2, 622.0], [94.3, 624.0], [94.4, 627.0], [94.5, 630.0], [94.6, 632.0], [94.7, 634.0], [94.8, 639.0], [94.9, 641.0], [95.0, 643.0], [95.1, 646.0], [95.2, 647.0], [95.3, 650.0], [95.4, 652.0], [95.5, 655.0], [95.6, 658.0], [95.7, 659.0], [95.8, 663.0], [95.9, 664.0], [96.0, 666.0], [96.1, 670.0], [96.2, 672.0], [96.3, 675.0], [96.4, 677.0], [96.5, 679.0], [96.6, 682.0], [96.7, 685.0], [96.8, 688.0], [96.9, 690.0], [97.0, 691.0], [97.1, 694.0], [97.2, 695.0], [97.3, 698.0], [97.4, 700.0], [97.5, 703.0], [97.6, 707.0], [97.7, 710.0], [97.8, 712.0], [97.9, 717.0], [98.0, 722.0], [98.1, 725.0], [98.2, 730.0], [98.3, 734.0], [98.4, 741.0], [98.5, 743.0], [98.6, 749.0], [98.7, 752.0], [98.8, 758.0], [98.9, 766.0], [99.0, 776.0], [99.1, 793.0], [99.2, 802.0], [99.3, 810.0], [99.4, 815.0], [99.5, 823.0], [99.6, 832.0], [99.7, 837.0], [99.8, 845.0], [99.9, 861.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 5035.0, "series": [{"data": [[0.0, 210.0], [1100.0, 3.0], [300.0, 5035.0], [600.0, 673.0], [700.0, 276.0], [400.0, 3823.0], [100.0, 1073.0], [200.0, 2960.0], [800.0, 119.0], [900.0, 4.0], [500.0, 1100.0], [1000.0, 1.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2157.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13120.0, "series": [{"data": [[0.0, 13120.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2157.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 31.89083333333335, "minX": 1.79686872E12, "maxY": 50.0, "series": [{"data": [[1.79686884E12, 49.813942891859064], [1.79686872E12, 31.89083333333335], [1.79686878E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686884E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 42.35483870967742, "minX": 1.0, "maxY": 528.0, "series": [{"data": [[2.0, 418.0], [3.0, 421.0], [4.0, 421.0], [5.0, 419.0], [6.0, 407.0], [7.0, 450.49999999999994], [8.0, 42.35483870967742], [9.0, 77.61538461538461], [10.0, 93.37037037037037], [11.0, 85.2962962962963], [12.0, 114.20000000000002], [13.0, 128.1904761904762], [14.0, 103.84615384615384], [15.0, 118.82142857142856], [16.0, 113.43478260869564], [17.0, 162.41379310344828], [18.0, 125.37037037037037], [19.0, 177.11111111111111], [20.0, 189.73076923076914], [21.0, 165.99999999999997], [22.0, 144.62499999999997], [23.0, 139.05405405405406], [24.0, 161.5], [25.0, 293.3571428571429], [26.0, 374.5833333333333], [27.0, 439.8181818181818], [28.0, 329.46666666666664], [29.0, 211.57142857142858], [30.0, 316.8333333333333], [31.0, 305.4090909090908], [32.0, 287.2857142857143], [33.0, 255.3030303030303], [34.0, 211.74193548387098], [35.0, 246.47826086956522], [36.0, 279.96428571428567], [37.0, 280.1153846153846], [38.0, 299.1304347826087], [39.0, 338.52], [40.0, 301.44444444444446], [41.0, 294.0740740740742], [42.0, 290.46874999999994], [43.0, 288.57692307692304], [44.0, 345.94999999999993], [45.0, 405.8421052631579], [46.0, 386.62500000000006], [47.0, 329.1818181818182], [48.0, 360.12499999999994], [49.0, 419.70833333333337], [50.0, 387.04378689907054], [1.0, 528.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.49734895594689, 376.48556653793287]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3500.0, "minX": 1.79686872E12, "maxY": 1022652.15, "series": [{"data": [[1.79686884E12, 898588.5666666667], [1.79686872E12, 163771.26666666666], [1.79686878E12, 1022652.15]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686884E12, 19203.333333333332], [1.79686872E12, 3500.0], [1.79686878E12, 21854.583333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686884E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 261.4341666666669, "minX": 1.79686872E12, "maxY": 400.1071666889086, "series": [{"data": [[1.79686884E12, 370.57199270960115], [1.79686872E12, 261.4341666666669], [1.79686878E12, 400.1071666889086]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686884E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 261.38583333333344, "minX": 1.79686872E12, "maxY": 400.0922194047774, "series": [{"data": [[1.79686884E12, 370.56546172539515], [1.79686872E12, 261.38583333333344], [1.79686878E12, 400.0922194047774]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686884E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686872E12, "maxY": 8.982500000000002, "series": [{"data": [[1.79686884E12, 0.0], [1.79686872E12, 8.982500000000002], [1.79686878E12, 1.8305084745762719]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686884E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 17.0, "minX": 1.79686872E12, "maxY": 1120.0, "series": [{"data": [[1.79686884E12, 845.0], [1.79686872E12, 758.0], [1.79686878E12, 1120.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686884E12, 586.5], [1.79686872E12, 435.9000000000001], [1.79686878E12, 529.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686884E12, 766.4499999999989], [1.79686872E12, 575.94], [1.79686878E12, 803.119999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686884E12, 672.0], [1.79686872E12, 506.0], [1.79686878E12, 629.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686884E12, 89.0], [1.79686872E12, 17.0], [1.79686878E12, 106.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686884E12, 346.0], [1.79686872E12, 276.0], [1.79686878E12, 390.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686884E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 33.5, "minX": 22.0, "maxY": 837.0, "series": [{"data": [[22.0, 33.5], [61.0, 812.0], [65.0, 775.0], [67.0, 659.0], [69.0, 837.0], [70.0, 689.5], [73.0, 552.0], [77.0, 564.0], [82.0, 290.0], [80.0, 604.5], [81.0, 579.0], [91.0, 595.0], [90.0, 556.0], [88.0, 578.5], [93.0, 543.0], [98.0, 450.0], [97.0, 453.0], [99.0, 514.0], [103.0, 567.0], [102.0, 504.5], [105.0, 528.0], [106.0, 405.0], [107.0, 540.0], [104.0, 454.0], [111.0, 270.0], [110.0, 380.5], [109.0, 364.0], [108.0, 449.0], [113.0, 429.0], [112.0, 402.0], [115.0, 424.0], [117.0, 361.0], [116.0, 459.0], [118.0, 372.5], [122.0, 392.5], [123.0, 384.0], [121.0, 406.0], [124.0, 383.0], [125.0, 380.0], [127.0, 366.0], [129.0, 200.0], [130.0, 355.0], [131.0, 390.0], [135.0, 379.0], [133.0, 345.0], [132.0, 357.5], [128.0, 405.5], [139.0, 336.5], [138.0, 321.5], [143.0, 360.5], [136.0, 364.0], [142.0, 317.5], [150.0, 256.5], [145.0, 291.0], [157.0, 298.0], [154.0, 329.5], [158.0, 287.5], [159.0, 326.0], [156.0, 264.0], [161.0, 357.0], [167.0, 275.0], [163.0, 279.0], [162.0, 260.5], [165.0, 283.0], [175.0, 251.0], [169.0, 316.0], [168.0, 301.0], [181.0, 307.0], [190.0, 263.0], [191.0, 268.0], [198.0, 259.0], [207.0, 260.0], [208.0, 257.0], [210.0, 213.0], [211.0, 173.0], [237.0, 214.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 237.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 33.5, "minX": 22.0, "maxY": 837.0, "series": [{"data": [[22.0, 33.5], [61.0, 812.0], [65.0, 775.0], [67.0, 659.0], [69.0, 837.0], [70.0, 689.5], [73.0, 552.0], [77.0, 564.0], [82.0, 290.0], [80.0, 604.5], [81.0, 579.0], [91.0, 595.0], [90.0, 556.0], [88.0, 578.5], [93.0, 543.0], [98.0, 450.0], [97.0, 453.0], [99.0, 514.0], [103.0, 567.0], [102.0, 504.5], [105.0, 528.0], [106.0, 405.0], [107.0, 540.0], [104.0, 454.0], [111.0, 270.0], [110.0, 380.5], [109.0, 364.0], [108.0, 449.0], [113.0, 429.0], [112.0, 402.0], [115.0, 424.0], [117.0, 361.0], [116.0, 459.0], [118.0, 372.5], [122.0, 392.5], [123.0, 384.0], [121.0, 406.0], [124.0, 383.0], [125.0, 380.0], [127.0, 366.0], [129.0, 200.0], [130.0, 355.0], [131.0, 390.0], [135.0, 379.0], [133.0, 345.0], [132.0, 357.5], [128.0, 405.5], [139.0, 336.5], [138.0, 321.0], [143.0, 360.5], [136.0, 364.0], [142.0, 317.5], [150.0, 256.5], [145.0, 291.0], [157.0, 298.0], [154.0, 329.5], [158.0, 287.5], [159.0, 326.0], [156.0, 264.0], [161.0, 357.0], [167.0, 275.0], [163.0, 279.0], [162.0, 260.5], [165.0, 283.0], [175.0, 251.0], [169.0, 316.0], [168.0, 301.0], [181.0, 307.0], [190.0, 263.0], [191.0, 268.0], [198.0, 259.0], [207.0, 260.0], [208.0, 257.0], [210.0, 213.0], [211.0, 173.0], [237.0, 214.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 237.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 20.833333333333332, "minX": 1.79686872E12, "maxY": 124.88333333333334, "series": [{"data": [[1.79686884E12, 108.9], [1.79686872E12, 20.833333333333332], [1.79686878E12, 124.88333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686884E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 20.0, "minX": 1.79686872E12, "maxY": 124.88333333333334, "series": [{"data": [[1.79686884E12, 109.73333333333333], [1.79686872E12, 20.0], [1.79686878E12, 124.88333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686884E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 20.0, "minX": 1.79686872E12, "maxY": 124.88333333333334, "series": [{"data": [[1.79686884E12, 109.73333333333333], [1.79686872E12, 20.0], [1.79686878E12, 124.88333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686884E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 20.0, "minX": 1.79686872E12, "maxY": 124.88333333333334, "series": [{"data": [[1.79686884E12, 109.73333333333333], [1.79686872E12, 20.0], [1.79686878E12, 124.88333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686884E12, "title": "Total Transactions Per Second"}},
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

