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
        data: {"result": {"minY": 33.0, "minX": 0.0, "maxY": 1049.0, "series": [{"data": [[0.0, 33.0], [0.1, 53.0], [0.2, 61.0], [0.3, 65.0], [0.4, 74.0], [0.5, 81.0], [0.6, 86.0], [0.7, 90.0], [0.8, 98.0], [0.9, 101.0], [1.0, 104.0], [1.1, 108.0], [1.2, 111.0], [1.3, 114.0], [1.4, 116.0], [1.5, 118.0], [1.6, 120.0], [1.7, 122.0], [1.8, 123.0], [1.9, 125.0], [2.0, 127.0], [2.1, 129.0], [2.2, 131.0], [2.3, 133.0], [2.4, 134.0], [2.5, 135.0], [2.6, 136.0], [2.7, 138.0], [2.8, 139.0], [2.9, 141.0], [3.0, 142.0], [3.1, 144.0], [3.2, 145.0], [3.3, 146.0], [3.4, 147.0], [3.5, 148.0], [3.6, 150.0], [3.7, 151.0], [3.8, 152.0], [3.9, 154.0], [4.0, 154.0], [4.1, 156.0], [4.2, 158.0], [4.3, 159.0], [4.4, 160.0], [4.5, 161.0], [4.6, 162.0], [4.7, 162.0], [4.8, 163.0], [4.9, 164.0], [5.0, 165.0], [5.1, 166.0], [5.2, 167.0], [5.3, 168.0], [5.4, 169.0], [5.5, 170.0], [5.6, 171.0], [5.7, 173.0], [5.8, 175.0], [5.9, 176.0], [6.0, 177.0], [6.1, 179.0], [6.2, 180.0], [6.3, 181.0], [6.4, 182.0], [6.5, 183.0], [6.6, 185.0], [6.7, 186.0], [6.8, 188.0], [6.9, 189.0], [7.0, 190.0], [7.1, 191.0], [7.2, 193.0], [7.3, 194.0], [7.4, 195.0], [7.5, 196.0], [7.6, 197.0], [7.7, 199.0], [7.8, 199.0], [7.9, 201.0], [8.0, 201.0], [8.1, 202.0], [8.2, 203.0], [8.3, 205.0], [8.4, 206.0], [8.5, 208.0], [8.6, 210.0], [8.7, 211.0], [8.8, 212.0], [8.9, 213.0], [9.0, 214.0], [9.1, 216.0], [9.2, 217.0], [9.3, 219.0], [9.4, 220.0], [9.5, 221.0], [9.6, 222.0], [9.7, 223.0], [9.8, 224.0], [9.9, 226.0], [10.0, 227.0], [10.1, 228.0], [10.2, 229.0], [10.3, 230.0], [10.4, 231.0], [10.5, 232.0], [10.6, 233.0], [10.7, 234.0], [10.8, 235.0], [10.9, 236.0], [11.0, 236.0], [11.1, 237.0], [11.2, 238.0], [11.3, 239.0], [11.4, 240.0], [11.5, 241.0], [11.6, 242.0], [11.7, 243.0], [11.8, 244.0], [11.9, 245.0], [12.0, 246.0], [12.1, 246.0], [12.2, 247.0], [12.3, 248.0], [12.4, 249.0], [12.5, 250.0], [12.6, 251.0], [12.7, 252.0], [12.8, 252.0], [12.9, 253.0], [13.0, 254.0], [13.1, 255.0], [13.2, 255.0], [13.3, 256.0], [13.4, 257.0], [13.5, 257.0], [13.6, 257.0], [13.7, 258.0], [13.8, 258.0], [13.9, 259.0], [14.0, 259.0], [14.1, 260.0], [14.2, 260.0], [14.3, 261.0], [14.4, 262.0], [14.5, 262.0], [14.6, 262.0], [14.7, 263.0], [14.8, 263.0], [14.9, 264.0], [15.0, 264.0], [15.1, 265.0], [15.2, 265.0], [15.3, 266.0], [15.4, 266.0], [15.5, 267.0], [15.6, 267.0], [15.7, 267.0], [15.8, 268.0], [15.9, 268.0], [16.0, 268.0], [16.1, 269.0], [16.2, 269.0], [16.3, 270.0], [16.4, 270.0], [16.5, 271.0], [16.6, 271.0], [16.7, 272.0], [16.8, 272.0], [16.9, 273.0], [17.0, 273.0], [17.1, 273.0], [17.2, 274.0], [17.3, 274.0], [17.4, 275.0], [17.5, 275.0], [17.6, 276.0], [17.7, 276.0], [17.8, 277.0], [17.9, 277.0], [18.0, 278.0], [18.1, 278.0], [18.2, 278.0], [18.3, 279.0], [18.4, 279.0], [18.5, 280.0], [18.6, 280.0], [18.7, 281.0], [18.8, 281.0], [18.9, 282.0], [19.0, 282.0], [19.1, 282.0], [19.2, 283.0], [19.3, 283.0], [19.4, 283.0], [19.5, 284.0], [19.6, 284.0], [19.7, 285.0], [19.8, 285.0], [19.9, 285.0], [20.0, 286.0], [20.1, 286.0], [20.2, 286.0], [20.3, 287.0], [20.4, 287.0], [20.5, 288.0], [20.6, 288.0], [20.7, 288.0], [20.8, 289.0], [20.9, 289.0], [21.0, 289.0], [21.1, 290.0], [21.2, 290.0], [21.3, 290.0], [21.4, 291.0], [21.5, 291.0], [21.6, 291.0], [21.7, 292.0], [21.8, 292.0], [21.9, 293.0], [22.0, 293.0], [22.1, 293.0], [22.2, 294.0], [22.3, 294.0], [22.4, 294.0], [22.5, 295.0], [22.6, 295.0], [22.7, 296.0], [22.8, 296.0], [22.9, 297.0], [23.0, 297.0], [23.1, 297.0], [23.2, 298.0], [23.3, 298.0], [23.4, 298.0], [23.5, 299.0], [23.6, 299.0], [23.7, 299.0], [23.8, 300.0], [23.9, 300.0], [24.0, 300.0], [24.1, 301.0], [24.2, 301.0], [24.3, 301.0], [24.4, 302.0], [24.5, 302.0], [24.6, 303.0], [24.7, 303.0], [24.8, 303.0], [24.9, 303.0], [25.0, 304.0], [25.1, 304.0], [25.2, 304.0], [25.3, 305.0], [25.4, 305.0], [25.5, 305.0], [25.6, 306.0], [25.7, 306.0], [25.8, 306.0], [25.9, 307.0], [26.0, 307.0], [26.1, 307.0], [26.2, 307.0], [26.3, 308.0], [26.4, 308.0], [26.5, 308.0], [26.6, 309.0], [26.7, 309.0], [26.8, 309.0], [26.9, 310.0], [27.0, 310.0], [27.1, 310.0], [27.2, 310.0], [27.3, 311.0], [27.4, 311.0], [27.5, 311.0], [27.6, 311.0], [27.7, 312.0], [27.8, 312.0], [27.9, 313.0], [28.0, 313.0], [28.1, 313.0], [28.2, 314.0], [28.3, 314.0], [28.4, 314.0], [28.5, 314.0], [28.6, 315.0], [28.7, 315.0], [28.8, 315.0], [28.9, 315.0], [29.0, 316.0], [29.1, 316.0], [29.2, 316.0], [29.3, 316.0], [29.4, 317.0], [29.5, 317.0], [29.6, 317.0], [29.7, 317.0], [29.8, 318.0], [29.9, 318.0], [30.0, 318.0], [30.1, 318.0], [30.2, 319.0], [30.3, 319.0], [30.4, 319.0], [30.5, 319.0], [30.6, 320.0], [30.7, 320.0], [30.8, 320.0], [30.9, 320.0], [31.0, 321.0], [31.1, 321.0], [31.2, 321.0], [31.3, 322.0], [31.4, 322.0], [31.5, 322.0], [31.6, 322.0], [31.7, 323.0], [31.8, 323.0], [31.9, 323.0], [32.0, 323.0], [32.1, 324.0], [32.2, 324.0], [32.3, 324.0], [32.4, 324.0], [32.5, 325.0], [32.6, 325.0], [32.7, 325.0], [32.8, 325.0], [32.9, 326.0], [33.0, 326.0], [33.1, 326.0], [33.2, 326.0], [33.3, 326.0], [33.4, 327.0], [33.5, 327.0], [33.6, 327.0], [33.7, 328.0], [33.8, 328.0], [33.9, 328.0], [34.0, 328.0], [34.1, 328.0], [34.2, 329.0], [34.3, 329.0], [34.4, 329.0], [34.5, 329.0], [34.6, 330.0], [34.7, 330.0], [34.8, 330.0], [34.9, 330.0], [35.0, 330.0], [35.1, 331.0], [35.2, 331.0], [35.3, 331.0], [35.4, 331.0], [35.5, 331.0], [35.6, 332.0], [35.7, 332.0], [35.8, 332.0], [35.9, 332.0], [36.0, 332.0], [36.1, 333.0], [36.2, 333.0], [36.3, 333.0], [36.4, 333.0], [36.5, 333.0], [36.6, 333.0], [36.7, 334.0], [36.8, 334.0], [36.9, 334.0], [37.0, 334.0], [37.1, 334.0], [37.2, 335.0], [37.3, 335.0], [37.4, 335.0], [37.5, 335.0], [37.6, 335.0], [37.7, 336.0], [37.8, 336.0], [37.9, 336.0], [38.0, 336.0], [38.1, 336.0], [38.2, 336.0], [38.3, 337.0], [38.4, 337.0], [38.5, 337.0], [38.6, 337.0], [38.7, 337.0], [38.8, 338.0], [38.9, 338.0], [39.0, 338.0], [39.1, 338.0], [39.2, 338.0], [39.3, 339.0], [39.4, 339.0], [39.5, 339.0], [39.6, 339.0], [39.7, 339.0], [39.8, 340.0], [39.9, 340.0], [40.0, 340.0], [40.1, 340.0], [40.2, 340.0], [40.3, 341.0], [40.4, 341.0], [40.5, 341.0], [40.6, 341.0], [40.7, 341.0], [40.8, 342.0], [40.9, 342.0], [41.0, 342.0], [41.1, 342.0], [41.2, 342.0], [41.3, 343.0], [41.4, 343.0], [41.5, 343.0], [41.6, 343.0], [41.7, 343.0], [41.8, 344.0], [41.9, 344.0], [42.0, 344.0], [42.1, 344.0], [42.2, 344.0], [42.3, 344.0], [42.4, 345.0], [42.5, 345.0], [42.6, 345.0], [42.7, 345.0], [42.8, 345.0], [42.9, 345.0], [43.0, 346.0], [43.1, 346.0], [43.2, 346.0], [43.3, 346.0], [43.4, 346.0], [43.5, 346.0], [43.6, 347.0], [43.7, 347.0], [43.8, 347.0], [43.9, 347.0], [44.0, 347.0], [44.1, 347.0], [44.2, 348.0], [44.3, 348.0], [44.4, 348.0], [44.5, 348.0], [44.6, 348.0], [44.7, 348.0], [44.8, 349.0], [44.9, 349.0], [45.0, 349.0], [45.1, 349.0], [45.2, 349.0], [45.3, 349.0], [45.4, 350.0], [45.5, 350.0], [45.6, 350.0], [45.7, 350.0], [45.8, 350.0], [45.9, 350.0], [46.0, 351.0], [46.1, 351.0], [46.2, 351.0], [46.3, 351.0], [46.4, 352.0], [46.5, 352.0], [46.6, 352.0], [46.7, 352.0], [46.8, 352.0], [46.9, 352.0], [47.0, 353.0], [47.1, 353.0], [47.2, 353.0], [47.3, 353.0], [47.4, 353.0], [47.5, 354.0], [47.6, 354.0], [47.7, 354.0], [47.8, 354.0], [47.9, 354.0], [48.0, 354.0], [48.1, 355.0], [48.2, 355.0], [48.3, 355.0], [48.4, 355.0], [48.5, 355.0], [48.6, 356.0], [48.7, 356.0], [48.8, 356.0], [48.9, 356.0], [49.0, 357.0], [49.1, 357.0], [49.2, 357.0], [49.3, 357.0], [49.4, 357.0], [49.5, 358.0], [49.6, 358.0], [49.7, 358.0], [49.8, 358.0], [49.9, 359.0], [50.0, 359.0], [50.1, 359.0], [50.2, 359.0], [50.3, 360.0], [50.4, 360.0], [50.5, 360.0], [50.6, 360.0], [50.7, 361.0], [50.8, 361.0], [50.9, 361.0], [51.0, 361.0], [51.1, 362.0], [51.2, 362.0], [51.3, 362.0], [51.4, 362.0], [51.5, 363.0], [51.6, 363.0], [51.7, 363.0], [51.8, 363.0], [51.9, 364.0], [52.0, 364.0], [52.1, 364.0], [52.2, 365.0], [52.3, 365.0], [52.4, 365.0], [52.5, 365.0], [52.6, 365.0], [52.7, 366.0], [52.8, 366.0], [52.9, 366.0], [53.0, 367.0], [53.1, 367.0], [53.2, 367.0], [53.3, 367.0], [53.4, 368.0], [53.5, 368.0], [53.6, 368.0], [53.7, 368.0], [53.8, 369.0], [53.9, 369.0], [54.0, 369.0], [54.1, 369.0], [54.2, 369.0], [54.3, 370.0], [54.4, 370.0], [54.5, 370.0], [54.6, 371.0], [54.7, 371.0], [54.8, 371.0], [54.9, 371.0], [55.0, 372.0], [55.1, 372.0], [55.2, 372.0], [55.3, 372.0], [55.4, 373.0], [55.5, 373.0], [55.6, 373.0], [55.7, 373.0], [55.8, 374.0], [55.9, 374.0], [56.0, 374.0], [56.1, 375.0], [56.2, 375.0], [56.3, 375.0], [56.4, 376.0], [56.5, 376.0], [56.6, 376.0], [56.7, 376.0], [56.8, 377.0], [56.9, 377.0], [57.0, 377.0], [57.1, 377.0], [57.2, 378.0], [57.3, 378.0], [57.4, 379.0], [57.5, 379.0], [57.6, 379.0], [57.7, 380.0], [57.8, 380.0], [57.9, 380.0], [58.0, 380.0], [58.1, 381.0], [58.2, 381.0], [58.3, 381.0], [58.4, 382.0], [58.5, 382.0], [58.6, 382.0], [58.7, 383.0], [58.8, 383.0], [58.9, 384.0], [59.0, 384.0], [59.1, 384.0], [59.2, 385.0], [59.3, 385.0], [59.4, 385.0], [59.5, 386.0], [59.6, 386.0], [59.7, 386.0], [59.8, 386.0], [59.9, 387.0], [60.0, 387.0], [60.1, 388.0], [60.2, 388.0], [60.3, 388.0], [60.4, 389.0], [60.5, 389.0], [60.6, 389.0], [60.7, 390.0], [60.8, 390.0], [60.9, 391.0], [61.0, 391.0], [61.1, 391.0], [61.2, 391.0], [61.3, 392.0], [61.4, 392.0], [61.5, 392.0], [61.6, 393.0], [61.7, 393.0], [61.8, 393.0], [61.9, 394.0], [62.0, 394.0], [62.1, 394.0], [62.2, 395.0], [62.3, 395.0], [62.4, 395.0], [62.5, 396.0], [62.6, 396.0], [62.7, 396.0], [62.8, 397.0], [62.9, 397.0], [63.0, 397.0], [63.1, 398.0], [63.2, 398.0], [63.3, 398.0], [63.4, 399.0], [63.5, 399.0], [63.6, 399.0], [63.7, 400.0], [63.8, 400.0], [63.9, 400.0], [64.0, 401.0], [64.1, 401.0], [64.2, 401.0], [64.3, 401.0], [64.4, 402.0], [64.5, 402.0], [64.6, 403.0], [64.7, 403.0], [64.8, 403.0], [64.9, 404.0], [65.0, 404.0], [65.1, 404.0], [65.2, 404.0], [65.3, 405.0], [65.4, 405.0], [65.5, 405.0], [65.6, 406.0], [65.7, 406.0], [65.8, 406.0], [65.9, 406.0], [66.0, 407.0], [66.1, 407.0], [66.2, 407.0], [66.3, 408.0], [66.4, 408.0], [66.5, 408.0], [66.6, 409.0], [66.7, 409.0], [66.8, 409.0], [66.9, 410.0], [67.0, 410.0], [67.1, 410.0], [67.2, 410.0], [67.3, 411.0], [67.4, 411.0], [67.5, 411.0], [67.6, 412.0], [67.7, 412.0], [67.8, 412.0], [67.9, 413.0], [68.0, 413.0], [68.1, 413.0], [68.2, 414.0], [68.3, 414.0], [68.4, 414.0], [68.5, 415.0], [68.6, 415.0], [68.7, 415.0], [68.8, 416.0], [68.9, 416.0], [69.0, 416.0], [69.1, 417.0], [69.2, 417.0], [69.3, 417.0], [69.4, 418.0], [69.5, 418.0], [69.6, 418.0], [69.7, 419.0], [69.8, 419.0], [69.9, 419.0], [70.0, 420.0], [70.1, 420.0], [70.2, 420.0], [70.3, 420.0], [70.4, 421.0], [70.5, 421.0], [70.6, 421.0], [70.7, 422.0], [70.8, 422.0], [70.9, 423.0], [71.0, 423.0], [71.1, 423.0], [71.2, 424.0], [71.3, 424.0], [71.4, 424.0], [71.5, 425.0], [71.6, 425.0], [71.7, 426.0], [71.8, 426.0], [71.9, 426.0], [72.0, 427.0], [72.1, 427.0], [72.2, 428.0], [72.3, 428.0], [72.4, 428.0], [72.5, 428.0], [72.6, 429.0], [72.7, 429.0], [72.8, 430.0], [72.9, 430.0], [73.0, 430.0], [73.1, 431.0], [73.2, 431.0], [73.3, 432.0], [73.4, 432.0], [73.5, 432.0], [73.6, 433.0], [73.7, 433.0], [73.8, 433.0], [73.9, 434.0], [74.0, 434.0], [74.1, 434.0], [74.2, 435.0], [74.3, 435.0], [74.4, 435.0], [74.5, 436.0], [74.6, 436.0], [74.7, 436.0], [74.8, 437.0], [74.9, 437.0], [75.0, 438.0], [75.1, 438.0], [75.2, 438.0], [75.3, 439.0], [75.4, 439.0], [75.5, 439.0], [75.6, 440.0], [75.7, 440.0], [75.8, 440.0], [75.9, 441.0], [76.0, 441.0], [76.1, 441.0], [76.2, 442.0], [76.3, 442.0], [76.4, 442.0], [76.5, 443.0], [76.6, 443.0], [76.7, 444.0], [76.8, 444.0], [76.9, 444.0], [77.0, 445.0], [77.1, 445.0], [77.2, 445.0], [77.3, 445.0], [77.4, 446.0], [77.5, 446.0], [77.6, 447.0], [77.7, 447.0], [77.8, 447.0], [77.9, 448.0], [78.0, 448.0], [78.1, 448.0], [78.2, 449.0], [78.3, 449.0], [78.4, 449.0], [78.5, 450.0], [78.6, 450.0], [78.7, 451.0], [78.8, 451.0], [78.9, 451.0], [79.0, 452.0], [79.1, 452.0], [79.2, 453.0], [79.3, 453.0], [79.4, 454.0], [79.5, 454.0], [79.6, 455.0], [79.7, 455.0], [79.8, 456.0], [79.9, 456.0], [80.0, 457.0], [80.1, 457.0], [80.2, 457.0], [80.3, 458.0], [80.4, 458.0], [80.5, 459.0], [80.6, 459.0], [80.7, 460.0], [80.8, 460.0], [80.9, 461.0], [81.0, 461.0], [81.1, 462.0], [81.2, 462.0], [81.3, 463.0], [81.4, 464.0], [81.5, 464.0], [81.6, 465.0], [81.7, 465.0], [81.8, 466.0], [81.9, 466.0], [82.0, 467.0], [82.1, 467.0], [82.2, 468.0], [82.3, 468.0], [82.4, 469.0], [82.5, 469.0], [82.6, 470.0], [82.7, 470.0], [82.8, 471.0], [82.9, 471.0], [83.0, 472.0], [83.1, 472.0], [83.2, 473.0], [83.3, 473.0], [83.4, 474.0], [83.5, 475.0], [83.6, 475.0], [83.7, 476.0], [83.8, 476.0], [83.9, 476.0], [84.0, 477.0], [84.1, 478.0], [84.2, 478.0], [84.3, 479.0], [84.4, 479.0], [84.5, 480.0], [84.6, 481.0], [84.7, 481.0], [84.8, 482.0], [84.9, 483.0], [85.0, 483.0], [85.1, 483.0], [85.2, 484.0], [85.3, 485.0], [85.4, 485.0], [85.5, 486.0], [85.6, 487.0], [85.7, 487.0], [85.8, 488.0], [85.9, 489.0], [86.0, 490.0], [86.1, 490.0], [86.2, 491.0], [86.3, 491.0], [86.4, 492.0], [86.5, 493.0], [86.6, 494.0], [86.7, 495.0], [86.8, 496.0], [86.9, 497.0], [87.0, 498.0], [87.1, 499.0], [87.2, 499.0], [87.3, 500.0], [87.4, 501.0], [87.5, 502.0], [87.6, 503.0], [87.7, 503.0], [87.8, 504.0], [87.9, 504.0], [88.0, 505.0], [88.1, 506.0], [88.2, 506.0], [88.3, 507.0], [88.4, 508.0], [88.5, 508.0], [88.6, 509.0], [88.7, 510.0], [88.8, 511.0], [88.9, 512.0], [89.0, 513.0], [89.1, 514.0], [89.2, 514.0], [89.3, 515.0], [89.4, 516.0], [89.5, 517.0], [89.6, 517.0], [89.7, 518.0], [89.8, 519.0], [89.9, 520.0], [90.0, 521.0], [90.1, 522.0], [90.2, 524.0], [90.3, 525.0], [90.4, 526.0], [90.5, 527.0], [90.6, 528.0], [90.7, 529.0], [90.8, 530.0], [90.9, 532.0], [91.0, 532.0], [91.1, 534.0], [91.2, 535.0], [91.3, 536.0], [91.4, 537.0], [91.5, 538.0], [91.6, 539.0], [91.7, 540.0], [91.8, 542.0], [91.9, 544.0], [92.0, 545.0], [92.1, 546.0], [92.2, 548.0], [92.3, 548.0], [92.4, 550.0], [92.5, 551.0], [92.6, 552.0], [92.7, 554.0], [92.8, 555.0], [92.9, 557.0], [93.0, 558.0], [93.1, 559.0], [93.2, 560.0], [93.3, 561.0], [93.4, 562.0], [93.5, 564.0], [93.6, 565.0], [93.7, 566.0], [93.8, 568.0], [93.9, 569.0], [94.0, 571.0], [94.1, 573.0], [94.2, 574.0], [94.3, 576.0], [94.4, 578.0], [94.5, 580.0], [94.6, 582.0], [94.7, 584.0], [94.8, 586.0], [94.9, 587.0], [95.0, 589.0], [95.1, 591.0], [95.2, 593.0], [95.3, 595.0], [95.4, 597.0], [95.5, 598.0], [95.6, 599.0], [95.7, 601.0], [95.8, 605.0], [95.9, 608.0], [96.0, 609.0], [96.1, 611.0], [96.2, 612.0], [96.3, 613.0], [96.4, 614.0], [96.5, 616.0], [96.6, 617.0], [96.7, 621.0], [96.8, 623.0], [96.9, 624.0], [97.0, 626.0], [97.1, 628.0], [97.2, 630.0], [97.3, 632.0], [97.4, 634.0], [97.5, 636.0], [97.6, 639.0], [97.7, 641.0], [97.8, 643.0], [97.9, 646.0], [98.0, 648.0], [98.1, 651.0], [98.2, 655.0], [98.3, 662.0], [98.4, 667.0], [98.5, 672.0], [98.6, 676.0], [98.7, 681.0], [98.8, 686.0], [98.9, 690.0], [99.0, 694.0], [99.1, 702.0], [99.2, 713.0], [99.3, 720.0], [99.4, 727.0], [99.5, 734.0], [99.6, 739.0], [99.7, 745.0], [99.8, 755.0], [99.9, 765.0], [100.0, 1049.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6197.0, "series": [{"data": [[0.0, 132.0], [300.0, 6197.0], [600.0, 538.0], [700.0, 139.0], [400.0, 3655.0], [200.0, 2473.0], [100.0, 1079.0], [800.0, 2.0], [900.0, 1.0], [500.0, 1303.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1967.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13554.0, "series": [{"data": [[0.0, 13554.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1967.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.70983368319066, "minX": 1.79686104E12, "maxY": 50.0, "series": [{"data": [[1.7968611E12, 50.0], [1.79686104E12, 46.70983368319066], [1.79686116E12, 48.96714406065713]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686116E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 89.88461538461537, "minX": 1.0, "maxY": 530.0, "series": [{"data": [[2.0, 468.0], [3.0, 479.0], [4.0, 483.0], [5.0, 484.0], [6.0, 418.5], [7.0, 367.7142857142857], [8.0, 105.57142857142857], [9.0, 118.85], [10.0, 90.39999999999999], [11.0, 89.88461538461537], [12.0, 98.53571428571428], [13.0, 142.44444444444446], [14.0, 161.58333333333334], [15.0, 274.9090909090909], [16.0, 175.8333333333333], [17.0, 199.56521739130437], [18.0, 128.3448275862069], [19.0, 205.23076923076923], [20.0, 149.92307692307693], [21.0, 188.33333333333331], [22.0, 177.07407407407408], [23.0, 165.68749999999997], [24.0, 171.64516129032265], [25.0, 154.46666666666667], [26.0, 186.71875], [27.0, 192.13043478260875], [28.0, 279.1538461538462], [29.0, 295.62068965517244], [30.0, 223.8695652173913], [31.0, 277.49999999999994], [32.0, 192.4705882352941], [33.0, 228.66666666666663], [34.0, 341.8461538461538], [35.0, 422.2857142857143], [36.0, 355.76190476190476], [37.0, 331.8], [38.0, 287.0], [39.0, 319.95454545454544], [40.0, 387.57142857142856], [41.0, 480.5], [42.0, 450.3200000000001], [43.0, 364.27777777777777], [44.0, 467.375], [45.0, 436.9375], [46.0, 307.0666666666667], [47.0, 324.44444444444446], [48.0, 343.53846153846155], [49.0, 461.7333333333333], [50.0, 378.903696565016], [1.0, 530.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.60820823400558, 370.6561432897367]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3462.0833333333335, "minX": 1.79686104E12, "maxY": 1111076.3833333333, "series": [{"data": [[1.7968611E12, 1111076.3833333333], [1.79686104E12, 845221.5333333333], [1.79686116E12, 161995.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968611E12, 23744.583333333332], [1.79686104E12, 18062.916666666668], [1.79686116E12, 3462.0833333333335]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686116E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 362.0599063458756, "minX": 1.79686104E12, "maxY": 439.157540016849, "series": [{"data": [[1.7968611E12, 367.2075912050121], [1.79686104E12, 362.0599063458756], [1.79686116E12, 439.157540016849]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686116E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 362.03584692394617, "minX": 1.79686104E12, "maxY": 439.1533277169336, "series": [{"data": [[1.7968611E12, 367.1992384227974], [1.79686104E12, 362.03584692394617], [1.79686116E12, 439.1533277169336]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686116E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686104E12, "maxY": 1.705473922170195, "series": [{"data": [[1.7968611E12, 1.3837366416902084], [1.79686104E12, 1.705473922170195], [1.79686116E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686116E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 33.0, "minX": 1.79686104E12, "maxY": 1049.0, "series": [{"data": [[1.7968611E12, 973.0], [1.79686104E12, 1049.0], [1.79686116E12, 758.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968611E12, 549.0], [1.79686104E12, 478.0], [1.79686116E12, 600.2]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968611E12, 703.0], [1.79686104E12, 585.0], [1.79686116E12, 743.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968611E12, 617.8999999999996], [1.79686104E12, 512.2999999999993], [1.79686116E12, 682.1999999999998]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968611E12, 85.0], [1.79686104E12, 33.0], [1.79686116E12, 256.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968611E12, 352.0], [1.79686104E12, 359.0], [1.79686116E12, 419.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686116E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 70.0, "minX": 36.0, "maxY": 698.0, "series": [{"data": [[36.0, 445.0], [73.0, 621.0], [78.0, 529.0], [79.0, 698.0], [82.0, 70.0], [85.0, 116.0], [86.0, 537.0], [90.0, 469.0], [89.0, 623.0], [88.0, 517.0], [95.0, 518.0], [93.0, 445.0], [99.0, 363.0], [98.0, 562.0], [96.0, 433.5], [103.0, 503.5], [105.0, 639.0], [106.0, 348.0], [110.0, 209.5], [111.0, 474.5], [109.0, 332.0], [112.0, 326.0], [115.0, 428.5], [114.0, 352.5], [113.0, 452.0], [119.0, 380.0], [116.0, 432.0], [117.0, 420.0], [122.0, 286.5], [123.0, 393.0], [124.0, 380.0], [126.0, 376.0], [127.0, 388.0], [131.0, 370.5], [130.0, 374.0], [129.0, 410.0], [128.0, 367.5], [132.0, 357.5], [134.0, 367.5], [135.0, 346.0], [133.0, 294.0], [142.0, 309.0], [139.0, 382.0], [143.0, 354.0], [138.0, 344.0], [140.0, 365.0], [137.0, 349.0], [136.0, 310.0], [141.0, 353.0], [145.0, 350.0], [148.0, 335.0], [146.0, 328.0], [147.0, 343.0], [149.0, 377.0], [150.0, 335.0], [151.0, 314.0], [144.0, 362.5], [152.0, 299.5], [159.0, 316.0], [153.0, 329.5], [160.0, 298.0], [165.0, 288.0], [161.0, 270.0], [164.0, 307.0], [170.0, 348.5], [175.0, 277.0], [176.0, 356.0], [189.0, 244.0], [201.0, 230.0], [200.0, 239.5], [203.0, 197.0], [206.0, 181.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 70.0, "minX": 36.0, "maxY": 698.0, "series": [{"data": [[36.0, 445.0], [73.0, 621.0], [78.0, 529.0], [79.0, 698.0], [82.0, 70.0], [85.0, 116.0], [86.0, 537.0], [90.0, 469.0], [89.0, 623.0], [88.0, 517.0], [95.0, 518.0], [93.0, 445.0], [99.0, 363.0], [98.0, 562.0], [96.0, 433.5], [103.0, 503.5], [105.0, 639.0], [106.0, 348.0], [110.0, 209.5], [111.0, 474.5], [109.0, 332.0], [112.0, 326.0], [115.0, 428.5], [114.0, 352.5], [113.0, 452.0], [119.0, 380.0], [116.0, 432.0], [117.0, 420.0], [122.0, 286.5], [123.0, 393.0], [124.0, 380.0], [126.0, 376.0], [127.0, 388.0], [131.0, 370.5], [130.0, 374.0], [129.0, 410.0], [128.0, 367.5], [132.0, 357.5], [134.0, 367.5], [135.0, 346.0], [133.0, 294.0], [142.0, 309.0], [139.0, 382.0], [143.0, 354.0], [138.0, 344.0], [140.0, 365.0], [137.0, 349.0], [136.0, 310.0], [141.0, 353.0], [145.0, 350.0], [148.0, 334.0], [146.0, 328.0], [147.0, 343.0], [149.0, 377.0], [150.0, 335.0], [151.0, 314.0], [144.0, 362.5], [152.0, 299.5], [159.0, 316.0], [153.0, 329.5], [160.0, 298.0], [165.0, 288.0], [161.0, 270.0], [164.0, 307.0], [170.0, 348.5], [175.0, 277.0], [176.0, 356.0], [189.0, 244.0], [201.0, 230.0], [200.0, 239.5], [203.0, 197.0], [206.0, 181.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 18.95, "minX": 1.79686104E12, "maxY": 135.68333333333334, "series": [{"data": [[1.7968611E12, 135.68333333333334], [1.79686104E12, 104.05], [1.79686116E12, 18.95]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686116E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 19.783333333333335, "minX": 1.79686104E12, "maxY": 135.68333333333334, "series": [{"data": [[1.7968611E12, 135.68333333333334], [1.79686104E12, 103.21666666666667], [1.79686116E12, 19.783333333333335]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686116E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 19.783333333333335, "minX": 1.79686104E12, "maxY": 135.68333333333334, "series": [{"data": [[1.7968611E12, 135.68333333333334], [1.79686104E12, 103.21666666666667], [1.79686116E12, 19.783333333333335]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686116E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 19.783333333333335, "minX": 1.79686104E12, "maxY": 135.68333333333334, "series": [{"data": [[1.7968611E12, 135.68333333333334], [1.79686104E12, 103.21666666666667], [1.79686116E12, 19.783333333333335]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686116E12, "title": "Total Transactions Per Second"}},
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

