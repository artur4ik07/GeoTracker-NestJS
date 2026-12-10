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
        data: {"result": {"minY": 26.0, "minX": 0.0, "maxY": 993.0, "series": [{"data": [[0.0, 26.0], [0.1, 34.0], [0.2, 44.0], [0.3, 51.0], [0.4, 59.0], [0.5, 65.0], [0.6, 73.0], [0.7, 82.0], [0.8, 87.0], [0.9, 95.0], [1.0, 98.0], [1.1, 99.0], [1.2, 101.0], [1.3, 106.0], [1.4, 108.0], [1.5, 109.0], [1.6, 111.0], [1.7, 113.0], [1.8, 115.0], [1.9, 118.0], [2.0, 119.0], [2.1, 121.0], [2.2, 122.0], [2.3, 124.0], [2.4, 125.0], [2.5, 126.0], [2.6, 127.0], [2.7, 129.0], [2.8, 131.0], [2.9, 133.0], [3.0, 134.0], [3.1, 135.0], [3.2, 137.0], [3.3, 138.0], [3.4, 139.0], [3.5, 140.0], [3.6, 141.0], [3.7, 142.0], [3.8, 143.0], [3.9, 145.0], [4.0, 145.0], [4.1, 146.0], [4.2, 147.0], [4.3, 148.0], [4.4, 149.0], [4.5, 150.0], [4.6, 152.0], [4.7, 154.0], [4.8, 155.0], [4.9, 156.0], [5.0, 157.0], [5.1, 158.0], [5.2, 160.0], [5.3, 161.0], [5.4, 162.0], [5.5, 163.0], [5.6, 165.0], [5.7, 166.0], [5.8, 167.0], [5.9, 169.0], [6.0, 170.0], [6.1, 171.0], [6.2, 172.0], [6.3, 173.0], [6.4, 174.0], [6.5, 175.0], [6.6, 176.0], [6.7, 177.0], [6.8, 178.0], [6.9, 179.0], [7.0, 180.0], [7.1, 181.0], [7.2, 182.0], [7.3, 182.0], [7.4, 183.0], [7.5, 184.0], [7.6, 185.0], [7.7, 186.0], [7.8, 187.0], [7.9, 188.0], [8.0, 189.0], [8.1, 189.0], [8.2, 190.0], [8.3, 190.0], [8.4, 191.0], [8.5, 192.0], [8.6, 192.0], [8.7, 192.0], [8.8, 193.0], [8.9, 193.0], [9.0, 194.0], [9.1, 194.0], [9.2, 195.0], [9.3, 195.0], [9.4, 196.0], [9.5, 196.0], [9.6, 197.0], [9.7, 197.0], [9.8, 198.0], [9.9, 199.0], [10.0, 200.0], [10.1, 200.0], [10.2, 201.0], [10.3, 201.0], [10.4, 202.0], [10.5, 203.0], [10.6, 204.0], [10.7, 205.0], [10.8, 205.0], [10.9, 206.0], [11.0, 207.0], [11.1, 208.0], [11.2, 208.0], [11.3, 209.0], [11.4, 210.0], [11.5, 211.0], [11.6, 212.0], [11.7, 213.0], [11.8, 214.0], [11.9, 215.0], [12.0, 216.0], [12.1, 216.0], [12.2, 217.0], [12.3, 218.0], [12.4, 218.0], [12.5, 219.0], [12.6, 220.0], [12.7, 221.0], [12.8, 221.0], [12.9, 222.0], [13.0, 222.0], [13.1, 223.0], [13.2, 224.0], [13.3, 224.0], [13.4, 225.0], [13.5, 226.0], [13.6, 226.0], [13.7, 226.0], [13.8, 227.0], [13.9, 227.0], [14.0, 228.0], [14.1, 228.0], [14.2, 229.0], [14.3, 229.0], [14.4, 230.0], [14.5, 230.0], [14.6, 231.0], [14.7, 231.0], [14.8, 232.0], [14.9, 233.0], [15.0, 233.0], [15.1, 234.0], [15.2, 234.0], [15.3, 234.0], [15.4, 235.0], [15.5, 235.0], [15.6, 235.0], [15.7, 236.0], [15.8, 236.0], [15.9, 237.0], [16.0, 237.0], [16.1, 238.0], [16.2, 238.0], [16.3, 239.0], [16.4, 239.0], [16.5, 239.0], [16.6, 240.0], [16.7, 240.0], [16.8, 241.0], [16.9, 241.0], [17.0, 242.0], [17.1, 242.0], [17.2, 242.0], [17.3, 243.0], [17.4, 243.0], [17.5, 244.0], [17.6, 244.0], [17.7, 244.0], [17.8, 245.0], [17.9, 245.0], [18.0, 246.0], [18.1, 246.0], [18.2, 246.0], [18.3, 246.0], [18.4, 247.0], [18.5, 247.0], [18.6, 247.0], [18.7, 247.0], [18.8, 248.0], [18.9, 248.0], [19.0, 248.0], [19.1, 248.0], [19.2, 249.0], [19.3, 249.0], [19.4, 250.0], [19.5, 250.0], [19.6, 250.0], [19.7, 250.0], [19.8, 251.0], [19.9, 251.0], [20.0, 251.0], [20.1, 252.0], [20.2, 252.0], [20.3, 252.0], [20.4, 253.0], [20.5, 253.0], [20.6, 253.0], [20.7, 254.0], [20.8, 254.0], [20.9, 254.0], [21.0, 254.0], [21.1, 254.0], [21.2, 255.0], [21.3, 255.0], [21.4, 256.0], [21.5, 256.0], [21.6, 256.0], [21.7, 257.0], [21.8, 257.0], [21.9, 258.0], [22.0, 258.0], [22.1, 259.0], [22.2, 259.0], [22.3, 259.0], [22.4, 260.0], [22.5, 260.0], [22.6, 260.0], [22.7, 261.0], [22.8, 261.0], [22.9, 261.0], [23.0, 262.0], [23.1, 262.0], [23.2, 263.0], [23.3, 263.0], [23.4, 263.0], [23.5, 263.0], [23.6, 264.0], [23.7, 264.0], [23.8, 265.0], [23.9, 265.0], [24.0, 265.0], [24.1, 266.0], [24.2, 266.0], [24.3, 267.0], [24.4, 267.0], [24.5, 267.0], [24.6, 268.0], [24.7, 268.0], [24.8, 268.0], [24.9, 269.0], [25.0, 269.0], [25.1, 269.0], [25.2, 269.0], [25.3, 270.0], [25.4, 270.0], [25.5, 270.0], [25.6, 271.0], [25.7, 271.0], [25.8, 271.0], [25.9, 271.0], [26.0, 272.0], [26.1, 272.0], [26.2, 272.0], [26.3, 272.0], [26.4, 273.0], [26.5, 273.0], [26.6, 274.0], [26.7, 274.0], [26.8, 274.0], [26.9, 274.0], [27.0, 275.0], [27.1, 275.0], [27.2, 275.0], [27.3, 276.0], [27.4, 276.0], [27.5, 276.0], [27.6, 277.0], [27.7, 277.0], [27.8, 277.0], [27.9, 278.0], [28.0, 278.0], [28.1, 278.0], [28.2, 279.0], [28.3, 279.0], [28.4, 279.0], [28.5, 280.0], [28.6, 280.0], [28.7, 280.0], [28.8, 280.0], [28.9, 281.0], [29.0, 281.0], [29.1, 281.0], [29.2, 282.0], [29.3, 282.0], [29.4, 282.0], [29.5, 282.0], [29.6, 283.0], [29.7, 283.0], [29.8, 284.0], [29.9, 284.0], [30.0, 284.0], [30.1, 284.0], [30.2, 285.0], [30.3, 285.0], [30.4, 285.0], [30.5, 286.0], [30.6, 286.0], [30.7, 286.0], [30.8, 287.0], [30.9, 287.0], [31.0, 287.0], [31.1, 287.0], [31.2, 287.0], [31.3, 288.0], [31.4, 288.0], [31.5, 288.0], [31.6, 289.0], [31.7, 289.0], [31.8, 289.0], [31.9, 290.0], [32.0, 290.0], [32.1, 290.0], [32.2, 291.0], [32.3, 291.0], [32.4, 291.0], [32.5, 292.0], [32.6, 292.0], [32.7, 292.0], [32.8, 293.0], [32.9, 293.0], [33.0, 293.0], [33.1, 293.0], [33.2, 294.0], [33.3, 294.0], [33.4, 294.0], [33.5, 294.0], [33.6, 295.0], [33.7, 295.0], [33.8, 295.0], [33.9, 295.0], [34.0, 296.0], [34.1, 296.0], [34.2, 296.0], [34.3, 297.0], [34.4, 297.0], [34.5, 297.0], [34.6, 298.0], [34.7, 298.0], [34.8, 298.0], [34.9, 299.0], [35.0, 299.0], [35.1, 299.0], [35.2, 300.0], [35.3, 300.0], [35.4, 300.0], [35.5, 300.0], [35.6, 301.0], [35.7, 301.0], [35.8, 301.0], [35.9, 302.0], [36.0, 302.0], [36.1, 302.0], [36.2, 302.0], [36.3, 303.0], [36.4, 303.0], [36.5, 304.0], [36.6, 304.0], [36.7, 304.0], [36.8, 305.0], [36.9, 305.0], [37.0, 305.0], [37.1, 305.0], [37.2, 306.0], [37.3, 306.0], [37.4, 306.0], [37.5, 307.0], [37.6, 307.0], [37.7, 308.0], [37.8, 308.0], [37.9, 308.0], [38.0, 309.0], [38.1, 309.0], [38.2, 309.0], [38.3, 310.0], [38.4, 310.0], [38.5, 310.0], [38.6, 311.0], [38.7, 311.0], [38.8, 311.0], [38.9, 311.0], [39.0, 312.0], [39.1, 312.0], [39.2, 313.0], [39.3, 313.0], [39.4, 313.0], [39.5, 314.0], [39.6, 314.0], [39.7, 315.0], [39.8, 315.0], [39.9, 315.0], [40.0, 316.0], [40.1, 316.0], [40.2, 317.0], [40.3, 317.0], [40.4, 317.0], [40.5, 317.0], [40.6, 318.0], [40.7, 318.0], [40.8, 318.0], [40.9, 319.0], [41.0, 319.0], [41.1, 319.0], [41.2, 319.0], [41.3, 320.0], [41.4, 320.0], [41.5, 320.0], [41.6, 321.0], [41.7, 321.0], [41.8, 321.0], [41.9, 322.0], [42.0, 322.0], [42.1, 323.0], [42.2, 323.0], [42.3, 323.0], [42.4, 324.0], [42.5, 324.0], [42.6, 324.0], [42.7, 325.0], [42.8, 325.0], [42.9, 325.0], [43.0, 325.0], [43.1, 326.0], [43.2, 326.0], [43.3, 327.0], [43.4, 327.0], [43.5, 327.0], [43.6, 328.0], [43.7, 328.0], [43.8, 329.0], [43.9, 329.0], [44.0, 329.0], [44.1, 330.0], [44.2, 330.0], [44.3, 330.0], [44.4, 330.0], [44.5, 331.0], [44.6, 331.0], [44.7, 331.0], [44.8, 332.0], [44.9, 332.0], [45.0, 333.0], [45.1, 333.0], [45.2, 333.0], [45.3, 334.0], [45.4, 334.0], [45.5, 334.0], [45.6, 335.0], [45.7, 336.0], [45.8, 336.0], [45.9, 336.0], [46.0, 336.0], [46.1, 337.0], [46.2, 337.0], [46.3, 337.0], [46.4, 338.0], [46.5, 338.0], [46.6, 338.0], [46.7, 339.0], [46.8, 339.0], [46.9, 340.0], [47.0, 340.0], [47.1, 340.0], [47.2, 341.0], [47.3, 341.0], [47.4, 341.0], [47.5, 342.0], [47.6, 342.0], [47.7, 343.0], [47.8, 343.0], [47.9, 343.0], [48.0, 343.0], [48.1, 344.0], [48.2, 344.0], [48.3, 344.0], [48.4, 345.0], [48.5, 345.0], [48.6, 345.0], [48.7, 346.0], [48.8, 346.0], [48.9, 346.0], [49.0, 346.0], [49.1, 347.0], [49.2, 347.0], [49.3, 348.0], [49.4, 348.0], [49.5, 348.0], [49.6, 349.0], [49.7, 349.0], [49.8, 349.0], [49.9, 349.0], [50.0, 350.0], [50.1, 350.0], [50.2, 350.0], [50.3, 351.0], [50.4, 351.0], [50.5, 351.0], [50.6, 351.0], [50.7, 352.0], [50.8, 352.0], [50.9, 352.0], [51.0, 352.0], [51.1, 353.0], [51.2, 353.0], [51.3, 353.0], [51.4, 353.0], [51.5, 354.0], [51.6, 354.0], [51.7, 354.0], [51.8, 354.0], [51.9, 355.0], [52.0, 355.0], [52.1, 355.0], [52.2, 356.0], [52.3, 356.0], [52.4, 356.0], [52.5, 356.0], [52.6, 356.0], [52.7, 357.0], [52.8, 357.0], [52.9, 357.0], [53.0, 357.0], [53.1, 358.0], [53.2, 358.0], [53.3, 358.0], [53.4, 358.0], [53.5, 359.0], [53.6, 359.0], [53.7, 359.0], [53.8, 359.0], [53.9, 360.0], [54.0, 360.0], [54.1, 360.0], [54.2, 360.0], [54.3, 361.0], [54.4, 361.0], [54.5, 361.0], [54.6, 362.0], [54.7, 362.0], [54.8, 362.0], [54.9, 363.0], [55.0, 363.0], [55.1, 363.0], [55.2, 363.0], [55.3, 364.0], [55.4, 364.0], [55.5, 364.0], [55.6, 364.0], [55.7, 365.0], [55.8, 365.0], [55.9, 365.0], [56.0, 365.0], [56.1, 366.0], [56.2, 366.0], [56.3, 366.0], [56.4, 366.0], [56.5, 367.0], [56.6, 367.0], [56.7, 367.0], [56.8, 368.0], [56.9, 368.0], [57.0, 368.0], [57.1, 368.0], [57.2, 369.0], [57.3, 369.0], [57.4, 369.0], [57.5, 370.0], [57.6, 370.0], [57.7, 370.0], [57.8, 370.0], [57.9, 371.0], [58.0, 371.0], [58.1, 371.0], [58.2, 372.0], [58.3, 372.0], [58.4, 372.0], [58.5, 372.0], [58.6, 373.0], [58.7, 373.0], [58.8, 373.0], [58.9, 374.0], [59.0, 374.0], [59.1, 374.0], [59.2, 374.0], [59.3, 375.0], [59.4, 375.0], [59.5, 375.0], [59.6, 376.0], [59.7, 376.0], [59.8, 376.0], [59.9, 377.0], [60.0, 377.0], [60.1, 377.0], [60.2, 377.0], [60.3, 378.0], [60.4, 378.0], [60.5, 378.0], [60.6, 379.0], [60.7, 379.0], [60.8, 379.0], [60.9, 380.0], [61.0, 380.0], [61.1, 380.0], [61.2, 381.0], [61.3, 381.0], [61.4, 381.0], [61.5, 381.0], [61.6, 382.0], [61.7, 382.0], [61.8, 382.0], [61.9, 382.0], [62.0, 383.0], [62.1, 383.0], [62.2, 383.0], [62.3, 384.0], [62.4, 384.0], [62.5, 384.0], [62.6, 384.0], [62.7, 385.0], [62.8, 385.0], [62.9, 385.0], [63.0, 386.0], [63.1, 386.0], [63.2, 386.0], [63.3, 387.0], [63.4, 387.0], [63.5, 387.0], [63.6, 388.0], [63.7, 388.0], [63.8, 388.0], [63.9, 388.0], [64.0, 389.0], [64.1, 389.0], [64.2, 389.0], [64.3, 389.0], [64.4, 390.0], [64.5, 390.0], [64.6, 390.0], [64.7, 391.0], [64.8, 391.0], [64.9, 391.0], [65.0, 392.0], [65.1, 392.0], [65.2, 393.0], [65.3, 393.0], [65.4, 393.0], [65.5, 393.0], [65.6, 394.0], [65.7, 394.0], [65.8, 394.0], [65.9, 395.0], [66.0, 395.0], [66.1, 396.0], [66.2, 396.0], [66.3, 396.0], [66.4, 397.0], [66.5, 397.0], [66.6, 397.0], [66.7, 397.0], [66.8, 398.0], [66.9, 398.0], [67.0, 398.0], [67.1, 399.0], [67.2, 399.0], [67.3, 399.0], [67.4, 400.0], [67.5, 400.0], [67.6, 400.0], [67.7, 401.0], [67.8, 401.0], [67.9, 401.0], [68.0, 402.0], [68.1, 402.0], [68.2, 402.0], [68.3, 402.0], [68.4, 403.0], [68.5, 403.0], [68.6, 404.0], [68.7, 404.0], [68.8, 404.0], [68.9, 405.0], [69.0, 405.0], [69.1, 405.0], [69.2, 405.0], [69.3, 406.0], [69.4, 406.0], [69.5, 406.0], [69.6, 407.0], [69.7, 407.0], [69.8, 407.0], [69.9, 408.0], [70.0, 408.0], [70.1, 408.0], [70.2, 409.0], [70.3, 409.0], [70.4, 409.0], [70.5, 409.0], [70.6, 410.0], [70.7, 410.0], [70.8, 410.0], [70.9, 411.0], [71.0, 411.0], [71.1, 412.0], [71.2, 412.0], [71.3, 412.0], [71.4, 413.0], [71.5, 413.0], [71.6, 413.0], [71.7, 413.0], [71.8, 414.0], [71.9, 414.0], [72.0, 414.0], [72.1, 415.0], [72.2, 415.0], [72.3, 416.0], [72.4, 417.0], [72.5, 417.0], [72.6, 417.0], [72.7, 418.0], [72.8, 418.0], [72.9, 419.0], [73.0, 419.0], [73.1, 419.0], [73.2, 420.0], [73.3, 420.0], [73.4, 421.0], [73.5, 421.0], [73.6, 421.0], [73.7, 421.0], [73.8, 422.0], [73.9, 422.0], [74.0, 423.0], [74.1, 423.0], [74.2, 423.0], [74.3, 423.0], [74.4, 424.0], [74.5, 424.0], [74.6, 425.0], [74.7, 425.0], [74.8, 425.0], [74.9, 426.0], [75.0, 426.0], [75.1, 426.0], [75.2, 427.0], [75.3, 427.0], [75.4, 428.0], [75.5, 428.0], [75.6, 429.0], [75.7, 429.0], [75.8, 430.0], [75.9, 430.0], [76.0, 431.0], [76.1, 431.0], [76.2, 431.0], [76.3, 432.0], [76.4, 432.0], [76.5, 433.0], [76.6, 433.0], [76.7, 433.0], [76.8, 433.0], [76.9, 434.0], [77.0, 434.0], [77.1, 434.0], [77.2, 435.0], [77.3, 435.0], [77.4, 435.0], [77.5, 436.0], [77.6, 436.0], [77.7, 436.0], [77.8, 437.0], [77.9, 437.0], [78.0, 438.0], [78.1, 438.0], [78.2, 439.0], [78.3, 439.0], [78.4, 439.0], [78.5, 440.0], [78.6, 440.0], [78.7, 440.0], [78.8, 441.0], [78.9, 441.0], [79.0, 441.0], [79.1, 442.0], [79.2, 442.0], [79.3, 443.0], [79.4, 443.0], [79.5, 443.0], [79.6, 444.0], [79.7, 444.0], [79.8, 445.0], [79.9, 445.0], [80.0, 446.0], [80.1, 446.0], [80.2, 446.0], [80.3, 447.0], [80.4, 447.0], [80.5, 447.0], [80.6, 448.0], [80.7, 448.0], [80.8, 449.0], [80.9, 449.0], [81.0, 450.0], [81.1, 450.0], [81.2, 451.0], [81.3, 451.0], [81.4, 451.0], [81.5, 452.0], [81.6, 453.0], [81.7, 453.0], [81.8, 453.0], [81.9, 454.0], [82.0, 454.0], [82.1, 455.0], [82.2, 455.0], [82.3, 456.0], [82.4, 456.0], [82.5, 457.0], [82.6, 457.0], [82.7, 458.0], [82.8, 458.0], [82.9, 458.0], [83.0, 459.0], [83.1, 459.0], [83.2, 460.0], [83.3, 461.0], [83.4, 461.0], [83.5, 462.0], [83.6, 463.0], [83.7, 463.0], [83.8, 464.0], [83.9, 465.0], [84.0, 466.0], [84.1, 466.0], [84.2, 467.0], [84.3, 468.0], [84.4, 468.0], [84.5, 469.0], [84.6, 469.0], [84.7, 470.0], [84.8, 471.0], [84.9, 471.0], [85.0, 472.0], [85.1, 472.0], [85.2, 473.0], [85.3, 473.0], [85.4, 474.0], [85.5, 474.0], [85.6, 475.0], [85.7, 476.0], [85.8, 477.0], [85.9, 478.0], [86.0, 478.0], [86.1, 479.0], [86.2, 479.0], [86.3, 480.0], [86.4, 481.0], [86.5, 481.0], [86.6, 482.0], [86.7, 483.0], [86.8, 484.0], [86.9, 485.0], [87.0, 485.0], [87.1, 486.0], [87.2, 487.0], [87.3, 488.0], [87.4, 488.0], [87.5, 489.0], [87.6, 490.0], [87.7, 491.0], [87.8, 492.0], [87.9, 493.0], [88.0, 493.0], [88.1, 494.0], [88.2, 495.0], [88.3, 495.0], [88.4, 496.0], [88.5, 497.0], [88.6, 498.0], [88.7, 498.0], [88.8, 499.0], [88.9, 499.0], [89.0, 500.0], [89.1, 501.0], [89.2, 502.0], [89.3, 503.0], [89.4, 504.0], [89.5, 505.0], [89.6, 505.0], [89.7, 506.0], [89.8, 507.0], [89.9, 509.0], [90.0, 509.0], [90.1, 511.0], [90.2, 512.0], [90.3, 513.0], [90.4, 514.0], [90.5, 515.0], [90.6, 515.0], [90.7, 517.0], [90.8, 518.0], [90.9, 519.0], [91.0, 520.0], [91.1, 521.0], [91.2, 522.0], [91.3, 523.0], [91.4, 524.0], [91.5, 526.0], [91.6, 527.0], [91.7, 528.0], [91.8, 529.0], [91.9, 529.0], [92.0, 531.0], [92.1, 532.0], [92.2, 533.0], [92.3, 534.0], [92.4, 535.0], [92.5, 536.0], [92.6, 537.0], [92.7, 538.0], [92.8, 540.0], [92.9, 542.0], [93.0, 543.0], [93.1, 545.0], [93.2, 546.0], [93.3, 548.0], [93.4, 550.0], [93.5, 552.0], [93.6, 553.0], [93.7, 555.0], [93.8, 556.0], [93.9, 559.0], [94.0, 560.0], [94.1, 562.0], [94.2, 563.0], [94.3, 564.0], [94.4, 566.0], [94.5, 567.0], [94.6, 569.0], [94.7, 570.0], [94.8, 571.0], [94.9, 572.0], [95.0, 574.0], [95.1, 574.0], [95.2, 575.0], [95.3, 576.0], [95.4, 577.0], [95.5, 579.0], [95.6, 580.0], [95.7, 581.0], [95.8, 583.0], [95.9, 585.0], [96.0, 587.0], [96.1, 590.0], [96.2, 591.0], [96.3, 594.0], [96.4, 595.0], [96.5, 599.0], [96.6, 602.0], [96.7, 605.0], [96.8, 609.0], [96.9, 611.0], [97.0, 614.0], [97.1, 616.0], [97.2, 619.0], [97.3, 622.0], [97.4, 626.0], [97.5, 629.0], [97.6, 632.0], [97.7, 635.0], [97.8, 640.0], [97.9, 642.0], [98.0, 650.0], [98.1, 654.0], [98.2, 659.0], [98.3, 663.0], [98.4, 667.0], [98.5, 673.0], [98.6, 678.0], [98.7, 681.0], [98.8, 685.0], [98.9, 689.0], [99.0, 692.0], [99.1, 695.0], [99.2, 699.0], [99.3, 702.0], [99.4, 708.0], [99.5, 715.0], [99.6, 726.0], [99.7, 741.0], [99.8, 753.0], [99.9, 801.0], [100.0, 993.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 5.0, "minX": 0.0, "maxY": 5238.0, "series": [{"data": [[0.0, 182.0], [600.0, 439.0], [300.0, 5238.0], [700.0, 113.0], [400.0, 3534.0], [100.0, 1443.0], [200.0, 4116.0], [800.0, 12.0], [900.0, 5.0], [500.0, 1229.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1785.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 14526.0, "series": [{"data": [[0.0, 14526.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1785.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 43.67411003236244, "minX": 1.79686614E12, "maxY": 50.0, "series": [{"data": [[1.79686626E12, 49.75202429149796], [1.79686614E12, 43.67411003236244], [1.7968662E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686626E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 62.61363636363635, "minX": 1.0, "maxY": 605.7272727272727, "series": [{"data": [[2.0, 512.0], [3.0, 418.0], [4.0, 445.0], [5.0, 453.0], [6.0, 593.0], [7.0, 524.0], [8.0, 535.8333333333334], [9.0, 127.48000000000002], [10.0, 120.35294117647058], [11.0, 97.58823529411762], [12.0, 62.61363636363635], [13.0, 137.2941176470588], [14.0, 157.39130434782612], [15.0, 106.35483870967741], [16.0, 131.03703703703704], [17.0, 149.91666666666669], [18.0, 143.76], [19.0, 134.4], [20.0, 243.0], [21.0, 322.2], [22.0, 353.76923076923083], [23.0, 226.9117647058824], [24.0, 171.34615384615387], [25.0, 186.7272727272727], [26.0, 157.95454545454547], [27.0, 293.85714285714283], [28.0, 330.40000000000003], [29.0, 304.64285714285717], [30.0, 363.75], [31.0, 426.63157894736844], [32.0, 387.0833333333333], [33.0, 461.1111111111111], [34.0, 605.7272727272727], [35.0, 563.3157894736843], [36.0, 379.17857142857144], [37.0, 288.33333333333326], [38.0, 262.96875000000006], [39.0, 259.03846153846155], [40.0, 338.2857142857142], [41.0, 365.2], [42.0, 322.3666666666667], [43.0, 309.13043478260875], [44.0, 360.68], [45.0, 392.68000000000006], [46.0, 362.7083333333333], [47.0, 365.375], [48.0, 365.40625000000006], [49.0, 312.64285714285705], [50.0, 358.3719687092572], [1.0, 574.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.72650358653659, 352.6450248298691]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 9012.5, "minX": 1.79686614E12, "maxY": 1130185.65, "series": [{"data": [[1.79686626E12, 674197.35], [1.79686614E12, 421721.5333333333], [1.7968662E12, 1130185.65]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686626E12, 14408.333333333334], [1.79686614E12, 9012.5], [1.7968662E12, 24152.916666666668]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686626E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 331.3504048583001, "minX": 1.79686614E12, "maxY": 362.94595469255756, "series": [{"data": [[1.79686626E12, 331.3504048583001], [1.79686614E12, 362.94595469255756], [1.7968662E12, 361.5045284385937]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686626E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 331.34574898785485, "minX": 1.79686614E12, "maxY": 362.91521035598726, "series": [{"data": [[1.79686626E12, 331.34574898785485], [1.79686614E12, 362.91521035598726], [1.7968662E12, 361.49523004468136]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686626E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686614E12, "maxY": 3.924271844660186, "series": [{"data": [[1.79686626E12, 0.0], [1.79686614E12, 3.924271844660186], [1.7968662E12, 1.542325806062069]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686626E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 26.0, "minX": 1.79686614E12, "maxY": 993.0, "series": [{"data": [[1.79686626E12, 812.0], [1.79686614E12, 993.0], [1.7968662E12, 940.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686626E12, 488.0], [1.79686614E12, 522.0], [1.7968662E12, 514.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686626E12, 692.0], [1.79686614E12, 699.0900000000001], [1.7968662E12, 692.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686626E12, 561.9499999999998], [1.79686614E12, 593.4499999999998], [1.7968662E12, 571.8999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686626E12, 95.0], [1.79686614E12, 26.0], [1.7968662E12, 106.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686626E12, 313.0], [1.79686614E12, 366.0], [1.7968662E12, 359.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686626E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 59.0, "minX": 7.0, "maxY": 683.0, "series": [{"data": [[7.0, 683.0], [62.0, 388.0], [82.0, 628.5], [84.0, 465.0], [91.0, 471.0], [89.0, 457.0], [94.0, 595.0], [96.0, 338.5], [97.0, 482.0], [99.0, 484.0], [98.0, 499.5], [100.0, 475.5], [101.0, 449.0], [103.0, 458.0], [102.0, 366.5], [105.0, 454.0], [106.0, 375.0], [110.0, 412.0], [111.0, 441.0], [113.0, 178.0], [114.0, 266.5], [115.0, 492.0], [112.0, 406.0], [116.0, 452.0], [119.0, 434.0], [117.0, 413.0], [118.0, 421.0], [120.0, 357.0], [122.0, 442.0], [123.0, 394.0], [127.0, 382.5], [125.0, 359.0], [126.0, 381.0], [124.0, 380.5], [133.0, 59.0], [129.0, 337.0], [135.0, 393.0], [132.0, 364.5], [131.0, 353.0], [134.0, 370.0], [140.0, 307.5], [141.0, 344.0], [136.0, 343.0], [138.0, 345.5], [143.0, 431.0], [142.0, 327.0], [150.0, 320.5], [145.0, 312.0], [148.0, 308.5], [151.0, 325.0], [149.0, 302.0], [153.0, 310.0], [154.0, 255.0], [157.0, 306.5], [159.0, 233.0], [156.0, 319.0], [162.0, 304.0], [167.0, 281.5], [163.0, 269.0], [160.0, 287.0], [166.0, 285.5], [169.0, 276.0], [175.0, 309.5], [174.0, 201.0], [180.0, 267.0], [183.0, 240.0], [181.0, 297.0], [179.0, 343.0], [198.0, 246.5], [192.0, 290.0], [205.0, 261.0], [220.0, 207.0], [223.0, 255.0], [216.0, 241.0], [230.0, 203.0], [224.0, 220.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 230.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 59.0, "minX": 7.0, "maxY": 683.0, "series": [{"data": [[7.0, 683.0], [62.0, 388.0], [82.0, 628.5], [84.0, 465.0], [91.0, 471.0], [89.0, 457.0], [94.0, 595.0], [96.0, 338.0], [97.0, 482.0], [99.0, 484.0], [98.0, 499.0], [100.0, 475.5], [101.0, 449.0], [103.0, 458.0], [102.0, 366.5], [105.0, 454.0], [106.0, 375.0], [110.0, 412.0], [111.0, 441.0], [113.0, 178.0], [114.0, 266.5], [115.0, 492.0], [112.0, 406.0], [116.0, 452.0], [119.0, 434.0], [117.0, 413.0], [118.0, 421.0], [120.0, 357.0], [122.0, 442.0], [123.0, 394.0], [127.0, 382.5], [125.0, 359.0], [126.0, 381.0], [124.0, 380.5], [133.0, 59.0], [129.0, 337.0], [135.0, 393.0], [132.0, 364.5], [131.0, 353.0], [134.0, 369.5], [140.0, 307.5], [141.0, 344.0], [136.0, 343.0], [138.0, 345.5], [143.0, 431.0], [142.0, 327.0], [150.0, 320.5], [145.0, 312.0], [148.0, 308.5], [151.0, 325.0], [149.0, 302.0], [153.0, 310.0], [154.0, 255.0], [157.0, 306.5], [159.0, 233.0], [156.0, 319.0], [162.0, 304.0], [167.0, 281.5], [163.0, 269.0], [160.0, 287.0], [166.0, 285.5], [169.0, 276.0], [175.0, 309.5], [174.0, 201.0], [180.0, 267.0], [183.0, 240.0], [181.0, 297.0], [179.0, 343.0], [198.0, 246.5], [192.0, 290.0], [205.0, 261.0], [220.0, 207.0], [223.0, 255.0], [216.0, 241.0], [230.0, 203.0], [224.0, 220.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 230.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 52.333333333333336, "minX": 1.79686614E12, "maxY": 138.01666666666668, "series": [{"data": [[1.79686626E12, 81.5], [1.79686614E12, 52.333333333333336], [1.7968662E12, 138.01666666666668]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686626E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 51.5, "minX": 1.79686614E12, "maxY": 138.01666666666668, "series": [{"data": [[1.79686626E12, 82.33333333333333], [1.79686614E12, 51.5], [1.7968662E12, 138.01666666666668]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686626E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 51.5, "minX": 1.79686614E12, "maxY": 138.01666666666668, "series": [{"data": [[1.79686626E12, 82.33333333333333], [1.79686614E12, 51.5], [1.7968662E12, 138.01666666666668]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686626E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 51.5, "minX": 1.79686614E12, "maxY": 138.01666666666668, "series": [{"data": [[1.79686626E12, 82.33333333333333], [1.79686614E12, 51.5], [1.7968662E12, 138.01666666666668]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686626E12, "title": "Total Transactions Per Second"}},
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

